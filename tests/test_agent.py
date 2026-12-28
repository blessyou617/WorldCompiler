"""Exercise the agent CLI and Python client using temporary loopback workbenches."""

import json
from pathlib import Path
import subprocess
import sys
import unittest
from unittest.mock import patch

from wc_agent import Client

if __package__:
    from . import test_workbench as fixtures
else:
    import test_workbench as fixtures


SCRIPT = Path(__file__).resolve().parents[1] / "wc_agent.py"


class Agent(unittest.TestCase):
    def setUp(self):
        self.workbench = fixtures.Workbench()
        self.addCleanup(self.workbench.doCleanups)
        self.workbench.setUp()
        self.port = self.workbench.server.server_port
        self.client = Client(port=self.port)

    def cli(self, *args, error=None):
        result = subprocess.run([sys.executable, "-X", "utf8", str(SCRIPT), "--port", str(self.port), *args],
                                capture_output=True, encoding="utf-8", timeout=20)
        if error:
            self.assertNotEqual(result.returncode, 0)
            self.assertIn(error, result.stderr)
            self.assertFalse(result.stdout)
        else:
            self.assertEqual(result.returncode, 0, result.stderr)
            return json.loads(result.stdout)

    def test_creation_and_inventory(self):
        self.assertEqual(self.cli("--list"), {"worlds": [], "unreadable": []})
        summary = self.cli("--new", "北湾", "春汛期间的海岸")
        world = self.client.call(self.client.api + "/" + summary["id"])
        self.assertEqual(world["description"], "春汛期间的海岸")
        self.assertEqual(world["events"][-1]["actor"], "ai")
        self.assertEqual(summary, dict(id=world["id"], revision=world["revision"], choices=[],
                                       url=f"http://127.0.0.1:{self.port}/?world={world['id']}",
                                       geography=dict(places=0, relations=0, review_groups=0,
                                                      url=summary["url"] + "#geography"),
                                       pending_sources=0, open_requests=0, doing_requests=0))
        self.assertEqual(self.cli("--list"), self.workbench.request(fixtures.WORLDS))

    def test_new_stops_on_ambiguous_inventory(self):
        first = self.cli("--new", "North Sound")
        self.cli("--new", "  nOrTh soUnd ", "A different edition", error="--list")
        broken = "f" * 32
        (self.workbench.root / broken).mkdir()
        self.cli("--new", "New Sound", error="unreadable")
        inventory = self.cli("--list")
        self.assertEqual(inventory["unreadable"], [broken])
        self.assertEqual([row["id"] for row in inventory["worlds"]], [first["id"]])

    def test_inspection_links_only_unanswered_choices_and_preserves_active_report(self):
        path, world = self.workbench.create()
        act = self.client.act
        options = [{"label": "A"}, {"label": "B"}]
        world = act(world, "task", kind="request", title="Edition?", options=options)
        task = world["tasks"][-1]
        world = act(world, "task", kind="request", title="Map?")
        world = act(world, "activity", state="working", text="Reviewing sources")
        result = self.cli(world["id"])
        self.assertEqual(result["open_requests"], 2)
        self.assertEqual(result["choices"], [dict(id=task["id"], title="Edition?",
                                                  url=result["url"] + "&request=" + task["id"])])
        self.assertEqual(self.workbench.request(path), world)

        replied = self.workbench.request(path, dict(action="source", kind="note", task_id=task["id"],
                                                    title="Edition", text="A"))
        with self.assertRaisesRegex(RuntimeError, "HTTP 409"):
            act(world, "activity", state="idle", text="Done")
        result = self.cli(world["id"])
        self.assertEqual(result["choices"], [])
        self.assertEqual(result["pending_sources"], 1)
        self.assertEqual(result["doing_requests"], 1)
        self.assertEqual(result["open_requests"], 1)
        self.assertEqual(self.workbench.request(path), replied)
        reopened = act(replied, "task_status", task_id=task["id"], status="open")
        self.assertEqual(self.client.summary(reopened)["choices"], [])

    def test_handoff_keeps_partial_duplicate_and_deferred_replies_without_writing(self):
        path, world = self.workbench.create()
        act = self.client.act
        world = self.workbench.request(path + "/files?name=chart.png", fixtures.PNG)
        chart = world["sources"][0]["id"]
        for title in ("Period?", "Original?", "Locator?"):
            world = act(world, "task", kind="request", title=title, options=[{"label":"A"}, {"label":"B"}])
        first, second, third = (t["id"] for t in world["tasks"][-3:])
        for task in (first, second):
            world = self.workbench.request(path + "/files?name=chart.png&task_id=" + task, fixtures.PNG)
        world = act(world, "source", kind="note", title="Details", text="Private log body", task_id=second)
        note = world["sources"][-1]["id"]
        world = act(world, "task_status", task_id=third, status="deferred")
        world = act(world, "activity", state="idle", text="Review the incoming note next.")
        result = self.cli("--handoff", world["id"])
        self.assertEqual(result["choices"], [])
        self.assertEqual(result["setting"], "missing")
        self.assertEqual(result["last_report"], world["agent"])
        self.assertEqual(result["request_replies"], [
            dict(id=first, status="doing", source_ids=[chart]),
            dict(id=second, status="doing", source_ids=[chart, note]),
            dict(id=third, status="deferred", source_ids=[]),
        ])
        self.assertEqual(result["pending_source_ids"], [chart, note])
        self.assertEqual(result["active_tasks"][0]["id"], first)
        self.assertNotIn("Private log body", json.dumps(result))
        self.assertEqual(self.workbench.request(path), world)
        self.cli("--handoff", "invalid", error="32-character")

    def test_handoff_recomputes_missing_offline_checks_and_setting_flag(self):
        path, w = self.workbench.create()
        act = self.client.act
        w = act(w, "source", kind="note", title="Log", text="Two directions")
        sid = w["sources"][0]["id"]
        w = act(w, "analyze", source_id=sid, summary="Conflicting directions")
        w = act(w, "claim", source_id=sid, locator="line 1", basis="statement", text="A and B")
        cid = w["claims"][0]["id"]
        w = act(w, "review", claim_id=cid, status="disputed")
        w = act(w, "setting", text="Two sites", source_ids=[sid])
        self.assertEqual(self.cli("--handoff", w["id"])["setting"], "current")
        for name in ("A", "B"):
            w = act(w, "place", name=name, claim_ids=[cid])
        for direction in ("north_of", "south_of"):
            w = act(w, "relation", from_id=w["places"][0]["id"], to_id=w["places"][1]["id"],
                    predicate=direction, claim_ids=[cid])
        manifest = self.workbench.root / w["id"] / "world.json"
        raw = manifest.read_bytes()
        online = self.cli("--handoff", w["id"])
        self.assertEqual(online["geography"]["review_groups"], 1)
        self.assertEqual(online["disputed_claim_ids"], [cid])
        self.assertEqual(online["setting"], "needs_review")
        self.assertEqual(online, self.client.summary(json.loads(raw), handoff=True))
        self.assertEqual(manifest.read_bytes(), raw)

    def test_suggest_protects_manual_and_recommended_covers(self):
        path, world = self.workbench.create()
        uploaded = self.workbench.request(path + "/files?name=bay.png", fixtures.PNG)
        args = ("--suggest", world["id"], uploaded["sources"][0]["id"], "Bay", "The bay at high tide")
        manual = self.workbench.request(path, dict(action="cover", cover="mist"))
        self.cli(*args, error="Keeping")
        self.assertEqual(self.workbench.request(path), manual)
        self.workbench.request(path, dict(action="cover", cover="auto"))
        suggestion = self.cli(*args)
        self.assertEqual(suggestion["source_id"], args[2])
        self.cli(*args, error="Keeping")
        self.assertEqual(self.workbench.request(path)["cover_suggestion"], suggestion)

    def test_client_rejects_other_destinations_and_redirects(self):
        for port in (0, 65536, True):
            with self.assertRaises(ValueError):
                Client(port)
        with patch("wc_agent.HTTPConnection") as connect:
            for url in ("http://example.test/api/worlds", self.client.base + "@example.test/api/worlds",
                        "http://127.0.0.1:0/api/worlds", self.client.base + "/other"):
                with self.assertRaises(ValueError):
                    self.client.call(url)
            connect.assert_not_called()
            reply = connect.return_value.getresponse.return_value
            reply.status = 307
            reply.getheader.side_effect = {"Location": "http://example.test/", "X-WorldCompiler": "1"}.get
            with self.assertRaisesRegex(RuntimeError, "307"):
                self.client.call(self.client.api)
            connect.assert_called_once_with("127.0.0.1", self.port, timeout=15)
            connect.return_value.request.assert_called_once()
