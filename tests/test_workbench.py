"""Exercise the same local HTTP API used by the browser and an incoming AI."""

from datetime import datetime, timedelta
import hashlib
import http.client
import json
from pathlib import Path
import tempfile
import threading
import unittest
from urllib.parse import urlencode

from workbench import make_server, running_workbench


WORLDS = "/api/worlds"


class Workbench(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.start_server()
        self.addCleanup(self.stop_server)

    def start_server(self):
        self.server = make_server(port=0, data_dir=self.root)
        self.thread = threading.Thread(target=self.server.serve_forever, args=(0.01,))
        self.thread.start()

    def stop_server(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()

    def request(self, path, data=None, *, expected=200, headers=None, download=False):
        method = "GET" if data is None else "POST"
        if headers is None:
            headers = {"X-WorldCompiler": "1"} if method == "POST" else {}
        if isinstance(data, dict):
            data = json.dumps(data, ensure_ascii=False).encode("utf-8")
            headers = {**headers, "Content-Type": "application/json"}
        client = http.client.HTTPConnection(*self.server.server_address, timeout=5)
        try:
            client.request(method, path, data, headers)
            response = client.getresponse()
            body = response.read()
            self.assertEqual(response.status, expected, (path, body[:300]))
            if download:
                self.assertTrue(response.getheader("Content-Disposition", "").startswith("attachment"))
                return body
            self.assertEqual(response.headers.get_content_type(), "application/json")
            result = json.loads(body)
            if expected >= 400:
                self.assertTrue(result["error"])
            return result
        finally:
            client.close()

    def create(self, name="North Sound", **fields):
        world = self.request(WORLDS, {"name": name, **fields}, expected=201)
        return f"{WORLDS}/{world['id']}", world

    def test_name_alone_and_distinct_worlds_survive_restart(self):
        first, original = self.create("北湾")
        self.assertTrue(original["tasks"])
        self.assertTrue(all(t["title"] and t["status"] == "open" for t in original["tasks"]))
        self.assertEqual(original["sources"], [])
        self.assertEqual(original["claims"], [])
        self.assertIsNone(original["agent"])
        self.assertEqual(set(original["coverage"]), {"primary", "community", "visual", "analog"})
        self.assertTrue(all(c["status"] == "unchecked" for c in original["coverage"].values()))

        second, other = self.create("北湾", empty_tasks=True)
        self.assertNotEqual(first, second)
        self.assertEqual(other["tasks"], [])
        changed = self.request(first, {"action": "rename", "name": "北湾港", "description": "Port"})
        self.assertEqual(changed["id"], original["id"])
        self.assertEqual(changed["name"], "北湾港")
        self.assertEqual(changed["description"], "Port")
        self.stop_server()
        manifest = self.root / changed["id"] / "world.json"
        self.assertEqual(json.loads(manifest.read_text(encoding="utf-8")), changed)
        self.start_server()
        self.assertEqual(self.request(first), changed)
        self.assertEqual(self.request(second), other)
        listing = self.request(WORLDS)["worlds"]
        self.assertCountEqual([(w["id"], w["name"]) for w in listing],
                              [(changed["id"], "北湾港"), (other["id"], "北湾")])

    def test_sample_copies_resolve_their_own_references(self):
        seen = set()
        for _ in range(2):
            world = self.request(WORLDS, {"sample": True}, expected=201)
            self.assertTrue(world["sample"])
            sources = {s["id"] for s in world["sources"]}
            self.assertTrue(sources.isdisjoint(seen))
            seen.update(sources)
            self.assertTrue(any(c["status"] == "disputed" for c in world["claims"]))
            for claim in world["claims"]:
                self.assertIn(claim["source_id"], sources)
                self.assertFalse(claim["adopted"])
            linked = [t["source_id"] for t in world["tasks"] if "source_id" in t]
            self.assertTrue(linked)
            self.assertTrue(set(linked) <= sources)

    def test_file_receipt_duplicate_and_private_download(self):
        path, original = self.create(empty_tasks=True)
        asked = self.request(path, {
            "action": "task", "title": "Find plate 3", "detail": "Index lacks the scale.",
            "kind": "request", "priority": "high", "actor": "ai",
        })
        task = asked["tasks"][0]
        self.assertEqual(task["status"], "open")
        params = {"name": "图 3 & key.png", "family": "visual", "task_id": task["id"]}
        content = b"\x00\xff\nscale 1:2000"
        receipt = self.request(path + "/files?" + urlencode(params), content)
        self.assertFalse(receipt["_duplicate"])
        source, = receipt["sources"]
        self.assertEqual(source["filename"], params["name"])
        self.assertEqual(source["family"], "visual")
        self.assertEqual(source["size"], len(content))
        self.assertEqual(source["sha256"], hashlib.sha256(content).hexdigest())
        self.assertEqual(source["status"], "pending")
        self.assertEqual(source["task_id"], task["id"])
        self.assertEqual(receipt["tasks"][0]["source_id"], source["id"])
        self.assertEqual(receipt["tasks"][0]["status"], "doing")
        self.assertEqual(receipt["claims"], [])

        again = self.request(path + "/files?name=copy.png", content)
        self.assertTrue(again["_duplicate"])
        self.assertEqual(again["sources"], [source])
        self.assertEqual(again["events"][-1]["type"], "duplicate")
        self.stop_server()
        folder = self.root / original["id"]
        self.assertEqual((folder / source["path"]).read_bytes(), content)
        self.assertEqual(len(list((folder / "files").iterdir())), 1)
        self.start_server()
        saved = self.request(path)
        self.assertNotIn("_duplicate", saved)
        self.assertEqual(saved["sources"], [source])
        download = "/files/" + source["id"]
        self.assertEqual(self.request(path + download, download=True), content)
        # A reused filename alone does not make a later edition a byte duplicate.
        revised = self.request(path + "/files?" + urlencode({"name": params["name"]}), content + b" v2")
        self.assertFalse(revised["_duplicate"])
        self.assertEqual(len(revised["sources"]), 2)
        self.assertEqual(self.request(path + download, download=True), content)
        other, _ = self.create()
        self.request(other + download, expected=404)

    def test_evidence_origin_analysis_review_and_adoption_are_separate(self):
        path, _ = self.create()
        catalog = self.request(path, {
            "action": "source", "kind": "link", "title": "Voyage log", "family": "primary",
            "url": "https://example.invalid/log", "edition": "Third",
        })
        source, = catalog["sources"]
        self.assertEqual(source["url"], "https://example.invalid/log")
        self.assertEqual(source["edition"], "Third")
        self.assertEqual(source["status"], "pending")
        analyzed = self.request(path, {
            "action": "analyze", "source_id": source["id"], "summary": "Travel time only.",
        })
        self.assertEqual(analyzed["sources"][0]["status"], "analyzed")
        self.assertEqual(analyzed["sources"][0]["summary"], "Travel time only.")
        self.assertEqual(analyzed["claims"], [])
        evidence = self.request(path, {
            "action": "claim", "source_id": source["id"], "text": "About 2 km offshore",
            "locator": "Day 3", "basis": "inference",
        })
        claim, = evidence["claims"]
        self.assertEqual(claim["source_id"], source["id"])
        self.assertEqual(claim["locator"], "Day 3")
        self.assertEqual(claim["basis"], "inference")
        self.assertEqual(claim["status"], "pending")
        self.assertFalse(claim["adopted"])
        for status in ("verified", "disputed", "pending"):
            reviewed = self.request(path, {"action": "review", "claim_id": claim["id"], "status": status})
            self.assertEqual(reviewed["claims"], [{**claim, "status": status}])
            self.assertEqual(reviewed["sources"], analyzed["sources"])
            self.assertEqual(reviewed["coverage"], catalog["coverage"])

    def test_saved_responses_and_unsolicited_note(self):
        path, _ = self.create(empty_tasks=True)
        ask = {"action": "task", "kind": "request", "title": "Tide log",
               "detail": "No times on the chart. We can still compare topography."}
        start = self.request(path, ask)
        task = start["tasks"][0]
        for status in ("deferred", "unavailable", "open", "doing", "done"):
            self.request(path, {"action": "task_status", "task_id": task["id"], "status": status})
            self.request(path, {**ask, "title": "TIDE LOG"}, expected=409)
            saved = self.request(path)
            self.assertEqual(len(saved["tasks"]), 1)
            self.assertEqual(saved["tasks"][0]["status"], status)
        updated = self.request(path, {
            "action": "source", "kind": "note", "title": "Field note",
            "text": "Walkable at low tide.", "family": "analog",
        })
        self.assertEqual(updated["sources"][0]["text"], "Walkable at low tide.")
        self.assertEqual(updated["tasks"], saved["tasks"])

    def test_old_upload_form_cannot_reopen_or_overwrite_a_request(self):
        path, initial = self.create(empty_tasks=True)
        requested = self.request(path, {"action": "task", "kind": "request", "title": "Sea charts"})
        task_id = requested["tasks"][0]["id"]
        form = {"task_id": task_id, "expected_task_status": "open"}
        for status in ("deferred", "unavailable", "done"):
            current = self.request(path, {"action": "task_status", "task_id": task_id, "status": status})
            self.request(path, dict(form, action="source", kind="note", title="Note", text="Old form"), expected=409)
            self.request(path + "/files?" + urlencode(dict(form, name="chart.jpg")), b"stale upload", expected=409)
            self.assertEqual(self.request(path), current)
            self.assertFalse(any((self.root / initial["id"] / "files").iterdir()))
        self.request(path, {"action": "source", "task_id": task_id, "kind": "note",
                            "title": "Unconditional", "text": "Keep closed"}, expected=409)

    def test_launcher_probe_and_live_polling(self):
        self.assertTrue(running_workbench(self.server.server_port))
        path, original = self.create()
        poll = path + "?since=" + str(original["revision"])
        self.assertEqual(self.request(poll), {"unchanged": True})
        current = self.request(path, {"actor": "ai", "action": "activity", "state": "working",
                                      "text": "Checking coastal control points"})
        self.assertEqual(self.request(poll), current)
        self.assertEqual(self.request(path + "?since=" + str(current["revision"])), {"unchanged": True})
        self.request(path + "?since=bogus", expected=400)

    def test_ai_updates_and_stale_write(self):
        path, start = self.create()
        coverage = {"action": "coverage", "family": "community", "actor": "ai",
                    "status": "partial", "detail": "One log read, charts missing.",
                    "expected_revision": start["revision"]}
        updated = self.request(path, coverage)
        self.assertEqual(updated["revision"], start["revision"] + 1)
        self.assertEqual(updated["coverage"]["community"]["status"], "partial")
        self.assertEqual(updated["coverage"]["community"]["detail"], coverage["detail"])
        self.assertEqual(updated["coverage"]["primary"], start["coverage"]["primary"])
        self.request(path, {**coverage, "status": "covered"}, expected=409)
        stale = urlencode({"name": "late.txt", "expected_revision": start["revision"]})
        self.request(path + "/files?" + stale, b"late", expected=409)
        self.assertFalse(any((self.root / start["id"] / "files").iterdir()))
        self.assertEqual(self.request(path), updated)
        for state in ("working", "waiting", "error", "idle"):
            message = f"Log review {state}"
            updated = self.request(path, {"action": "activity", "actor": "ai", "state": state, "text": message})
            self.assertEqual(updated["agent"]["state"], state)
            self.assertEqual(updated["agent"]["text"], message)
            self.assertEqual(updated["events"][-1]["actor"], "ai")
            self.assertIn(message, updated["events"][-1]["text"])
        events = self.request(path)["events"]
        self.assertEqual(len(events), len(start["events"]) + 5)
        self.assertEqual(len({event["id"] for event in events}), len(events))
        for event in events:
            stamp = datetime.fromisoformat(event["created_at"].replace("Z", "+00:00"))
            self.assertEqual(stamp.utcoffset(), timedelta(0))

    def test_bad_actions_and_dangling_references_do_not_mutate_project(self):
        self.request(WORLDS, {"name": "  "}, expected=400)
        path, start = self.create()
        self.request(path, b"{", expected=400,
                     headers={"X-WorldCompiler": "1", "Content-Type": "application/json"})
        for action, expected in [
            ({"action": "unknown"}, 400),
            ({"action": "source", "kind": "link", "title": "Book", "family": "primary",
              "url": "file:///book.pdf"}, 400),
            ({"action": "coverage", "family": "unknown", "status": "covered", "detail": "x"}, 400),
            ({"action": "task_status", "task_id": start["tasks"][0]["id"], "status": "lost"}, 400),
            ({"action": "claim", "source_id": "missing", "text": "x", "locator": "y",
              "basis": "statement"}, 404),
            ({"action": "review", "claim_id": "missing", "status": "verified"}, 404),
        ]:
            with self.subTest(action=action):
                self.request(path, action, expected=expected)
        self.request(path + "/files?name=empty.txt", b"", expected=400)
        self.request(path + "/files?name=bad%2Fpath.txt", b"x", expected=400)
        self.request(path + "/files?name=x&task_id=missing", b"x", expected=404)
        self.assertEqual(self.request(path), start)
        self.assertFalse(any((self.root / start["id"] / "files").glob("*")))

    def test_local_host_and_write_guards(self):
        host, port = self.server.server_address
        self.assertEqual(host, "127.0.0.1")
        guard = {"X-WorldCompiler": "1"}
        self.request(WORLDS, expected=403, headers={"Host": "other.invalid"})
        self.request(WORLDS, {"name": "Denied"}, expected=403, headers={})
        self.request(WORLDS, {"name": "Denied"}, expected=403,
                     headers={**guard, "Origin": "https://other.invalid"})
        self.request(WORLDS, {"name": "Denied"}, expected=403,
                     headers={**guard, "Origin": f"http://{host}:{port - 1}"})
        self.assertEqual(self.request(WORLDS)["worlds"], [])
        self.request(WORLDS, {"name": "Allowed"}, expected=201,
                     headers={**guard, "Origin": f"http://{host}:{port}"})
