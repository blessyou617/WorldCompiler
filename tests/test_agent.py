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
