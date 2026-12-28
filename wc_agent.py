"""Inspect a local WorldCompiler project or make explicit AI updates."""

import argparse
from http.client import HTTPConnection, HTTPException
import json
import re
from urllib.parse import urlsplit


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

    def summary(self, world):
        url = self.base + "/?world=" + world["id"]
        requests = [t for t in world["tasks"] if t["kind"] == "request"]
        return {
            "url": url, "id": world["id"], "revision": world["revision"],
            "pending_sources": sum(s["status"] == "pending" for s in world["sources"]),
            "open_requests": sum(t["status"] == "open" for t in requests),
            "doing_requests": sum(t["status"] == "doing" for t in requests),
            "choices": [
                dict(id=t["id"], title=t["title"], url=url + "&request=" + t["id"])
                for t in requests if t["status"] == "open" and t.get("options") and not t.get("source_id")
            ],
        }


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, allow_abbrev=False,
        usage="%(prog)s [--port PORT] (--list | ID | --new NAME [BRIEF] | --suggest ID SOURCE_ID TITLE REASON)")
    parser.add_argument("--port", type=int, default=8765)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--list", action="store_true", help="list existing projects and unreadable IDs")
    mode.add_argument("--new", nargs="+", metavar="NAME", help="create from a name and optional quoted brief")
    mode.add_argument("--suggest", nargs=4, metavar=("ID", "SOURCE_ID", "TITLE", "REASON"),
                      help="recommend a local image if the cover is still unset")
    mode.add_argument("id", nargs="?", metavar="ID", help="inspect a project without writing")
    args = parser.parse_args()
    try:
        client = Client(args.port)
        if args.list:
            result = client.call(client.api)
        elif args.new:
            if len(args.new) > 2:
                parser.error("Use --new NAME [BRIEF]. Quote multi-word arguments.")
            result = client.summary(client.create(*args.new))
        else:
            world_id = args.suggest[0] if args.suggest else args.id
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
                result = client.summary(world)
    except (OSError, HTTPException) as error:
        parser.exit(1, f"Check the local workbench on port {args.port}. Verify saved changes before retrying. {error}\n")
    except (RuntimeError, ValueError) as error:
        parser.exit(1, f"{error}\n")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
