"""Inspect a local WorldCompiler project or make explicit AI updates."""

import argparse
from http.client import HTTPConnection, HTTPException
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

from wc_checks import relation_checks


def verify_files(project):
    """Read one stopped project or backup. Do not enumerate sibling projects."""
    from wc_store import MAX_COVER, Problem, Store, check_source_stream, cover_extension, cover_path, safe_path

    folder = Path(project).absolute()
    store = Store(folder.parent, create=False)
    try:
        world = store.read(folder.name)
        folder = store.root / world["id"]
        if (type(world["revision"]) is not int or world["revision"] < 1
                or not isinstance(world["sources"], list) or not isinstance(world["events"], list)
                or any(s["kind"] not in ("file", "link", "note") for s in world["sources"])
                or (world["cover"] == "custom" and not world["cover_version"])):
            raise ValueError("Invalid project records.")
        files = [s for s in world["sources"] if s["kind"] == "file"]
        # Cover changes preserve earlier versions only in the event history.
        covers = set()
        for row in [world, *world["events"]]:
            if row.get("cover_version"):
                covers.add(row["cover_version"])
            if row.get("cover_suggestion"):
                covers.add(row["cover_suggestion"]["version"])
        result = dict(id=world["id"], revision=world["revision"], files=len(files),
                      covers=len(covers), issues=[])
        for source in files:
            sid = source["id"]
            path = safe_path(folder / "files", sid)
            if (source["path"] != "files/" + sid or type(source["size"]) is not int
                    or source["size"] <= 0 or not re.fullmatch("[0-9a-f]{64}", source["sha256"])):
                raise ValueError("Invalid attachment reference.")
            try:
                with path.open("rb") as stream:
                    check_source_stream(stream, source)
            except FileNotFoundError:
                result["issues"].append(dict(source_id=sid, problem="missing"))
            except Problem:
                result["issues"].append(dict(source_id=sid, problem="mismatch"))
            except OSError:
                result["issues"].append(dict(source_id=sid, problem="unreadable"))
        for version in sorted(covers):
            path = cover_path(folder, version)
            try:
                with path.open("rb") as stream:
                    data = stream.read(MAX_COVER + 1)
                if len(data) > MAX_COVER or cover_extension(data) != path.suffix:
                    raise ValueError
            except FileNotFoundError:
                result["issues"].append(dict(cover_version=version, problem="missing"))
            except (ValueError, Problem):
                result["issues"].append(dict(cover_version=version, problem="invalid_header"))
            except OSError:
                result["issues"].append(dict(cover_version=version, problem="unreadable"))
        return result
    except (KeyError, TypeError, AttributeError, ValueError, Problem, OSError) as exc:
        raise ValueError("Check the project folder, ID, world.json and local file references.") from exc


def _request_updates_since_report(world, requests):
    """Index receipts and status changes in log order, or None without a report."""
    if not world.get("agent"):
        return None
    request_ids = {t["id"] for t in requests}
    fields = ("id", "type", "actor", "task_id", "source_id", "status")
    updates = []
    for event in reversed(world["events"]):
        if event["type"] == "activity":
            updates.reverse()
            return updates
        # An analyzed file can arrive again without changing pending or unique source IDs.
        if event["type"] in ("source", "duplicate", "task_status") and event.get("task_id") in request_ids:
            updates.append({k: event[k] for k in fields if k in event})
    return None


class Client:
    def __init__(self, port=8765):
        if type(port) is not int or not 1 <= port <= 65535:
            raise ValueError("Port must be an integer from 1 to 65535.")
        self.port = port
        self.base = f"http://127.0.0.1:{port}"
        self.api = self.base + "/api/worlds"

    def call(self, url, data=None):
        """GET or POST JSON directly to this workbench, without proxies or redirects."""
        parts = urlsplit(url)
        if (parts.scheme != "http" or parts.netloc != f"127.0.0.1:{self.port}" or parts.fragment
                or not re.fullmatch(r"/api/worlds(?:/[0-9a-f]{32})?", parts.path)):
            raise ValueError(f"Expected a local JSON endpoint under {self.api}.")
        path = parts.path + ("?" + parts.query if parts.query else "")
        body = None if data is None else json.dumps(data, ensure_ascii=False).encode("utf-8")
        headers = {"Content-Type": "application/json", "X-WorldCompiler": "1"}
        connection = HTTPConnection("127.0.0.1", self.port, timeout=15)
        try:
            connection.request("GET" if body is None else "POST", path, body, headers)
            response = connection.getresponse()
            if response.getheader("X-WorldCompiler") != "1" or 300 <= response.status < 400:
                raise RuntimeError(f"Unexpected HTTP {response.status}. Check the workbench at {self.base}.")
            result = json.load(response)
            if response.status >= 400:
                raise RuntimeError(f"HTTP {response.status} {result['error']}")
            return result
        finally:
            connection.close()

    def act(self, world, action, **fields):
        return self.call(self.api + "/" + world["id"], dict(
            action=action, actor="ai", expected_revision=world["revision"], **fields))

    def create(self, name, brief=""):
        inventory = self.call(self.api)
        names = [w.get("name") for w in inventory["worlds"]]
        if inventory["unreadable"] or not all(isinstance(n, str) and n.strip() for n in names):
            raise RuntimeError("Check unreadable projects with --list before creating a world.")
        if name.strip().casefold() in (n.strip().casefold() for n in names):
            raise RuntimeError("Name already exists. Check IDs and scope with --list before creating a world.")
        return self.call(self.api, dict(actor="ai", name=name, description=brief))

    def summary(self, world, *, handoff=False):
        url = self.base + "/?world=" + world["id"]
        requests = [t for t in world["tasks"] if t["kind"] == "request"]
        checks = world.get("relation_checks")
        if checks is None:
            checks = relation_checks(world)
        # A duplicate file may have answered multiple requests. Its own task_id only
        # records the first receipt, while a task's source_id points to the latest.
        replies = {}
        for entry in world["events"]:
            if entry["type"] in ("source", "duplicate") and entry.get("task_id"):
                replies.setdefault(entry["task_id"], {})[entry["source_id"]] = None
        for source in world["sources"]:
            if source.get("task_id"):
                replies.setdefault(source["task_id"], {})[source["id"]] = None
        for task in requests:
            if task.get("source_id"):
                replies.setdefault(task["id"], {})[task["source_id"]] = None
        result = {
            "url": url, "id": world["id"], "revision": world["revision"],
            "pending_sources": sum(s["status"] == "pending" for s in world["sources"]),
            "open_requests": sum(t["status"] == "open" for t in requests),
            "doing_requests": sum(t["status"] == "doing" for t in requests),
            "geography": {
                "url": url + "#geography",
                "places": len(world.get("places", [])),
                "relations": len(world.get("relations", [])),
                "review_groups": len(checks),
            },
            "choices": [
                dict(id=t["id"], title=t["title"], url=url + "&request=" + t["id"])
                for t in requests if t["status"] == "open" and t.get("options") and t["id"] not in replies
            ],
        }
        if not handoff:
            return result

        if world.get("scenes"):
            from wc_scenes import scene_summary
            result["scenes"] = dict(url=url + "#scenes", **scene_summary(world))

        # Keep this index small. Read the full project for the actual evidence and replies.
        setting = world.get("setting")
        if setting and "stale" not in setting:
            from wc_atlas import library_digest
            stale = setting.get("library_sha256") != library_digest(world)
        else:
            stale = setting and setting["stale"]
        tasks = [t for t in world["tasks"] if t["status"] in ("open", "doing")]
        tasks.sort(key=lambda t: (t["status"] != "doing", t["priority"] != "high"))
        result.update(
            name=world["name"], manifest_url=self.api + "/" + world["id"],
            last_report=world.get("agent"),
            request_updates_since_report=_request_updates_since_report(world, requests),
            setting="missing" if not setting else "needs_review" if stale else "current",
            map_source_id=(world.get("map_overview") or {}).get("source_id"),
            coverage={key: value["status"] for key, value in world["coverage"].items()},
            pending_source_ids=[s["id"] for s in world["sources"] if s["status"] == "pending"],
            disputed_claim_ids=[c["id"] for c in world["claims"] if c["status"] == "disputed"],
            relation_checks=checks,
            active_tasks=[{k: t[k] for k in ("id", "title", "kind", "priority", "status")} for t in tasks],
            request_replies=[dict(id=t["id"], status=t["status"], source_ids=list(replies.get(t["id"], {})))
                             for t in requests if t["id"] in replies or t["status"] in ("deferred", "unavailable")],
        )
        return result


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, allow_abbrev=False,
        usage="%(prog)s [--port PORT] (--list | ID | --handoff ID | --verify-files FOLDER | --new NAME [BRIEF] | --suggest ID SOURCE_ID TITLE REASON)")
    parser.add_argument("--port", type=int, default=8765)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--list", action="store_true", help="list existing projects and unreadable IDs")
    mode.add_argument("--handoff", metavar="ID", help="read pending work, replies and checks without writing")
    mode.add_argument("--verify-files", metavar="FOLDER", type=Path,
                      help="offline check of one project folder's attachment receipts and cover headers")
    mode.add_argument("--new", nargs="+", metavar="NAME", help="create from a name and optional quoted brief")
    mode.add_argument("--suggest", nargs=4, metavar=("ID", "SOURCE_ID", "TITLE", "REASON"),
                      help="recommend a local image if the cover is still unset")
    mode.add_argument("id", nargs="?", metavar="ID", help="inspect a project without writing")
    args = parser.parse_args()
    try:
        if args.verify_files is not None:
            result = verify_files(args.verify_files)
            print(json.dumps(result, indent=2))
            if result["issues"]:
                parser.exit(1)
            return
        client = Client(args.port)
        if args.list:
            result = client.call(client.api)
        elif args.new:
            if len(args.new) > 2:
                parser.error("Use --new NAME [BRIEF]. Quote multi-word arguments.")
            result = client.summary(client.create(*args.new))
        else:
            world_id = args.suggest[0] if args.suggest else args.handoff or args.id or ""
            if not re.fullmatch("[0-9a-f]{32}", world_id):
                parser.error("Use a 32-character world ID from --list.")
            world = client.call(client.api + "/" + world_id)
            if args.suggest:
                if world["cover"] != "auto" or world["cover_suggestion"]:
                    raise RuntimeError("Keeping the existing cover.")
                _, source_id, title, reason = args.suggest
                world = client.act(world, "suggest_cover", source_id=source_id, title=title, reason=reason)
                result = world["cover_suggestion"]
            else:
                result = client.summary(world, handoff=args.handoff is not None)
    except (OSError, HTTPException) as error:
        parser.exit(1, f"Check the local workbench on port {args.port}. Verify saved changes before retrying. {error}\n")
    except (RuntimeError, ValueError) as error:
        parser.exit(1, f"{error}\n")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
