"""Exercise structured research requests through an isolated loopback workbench."""

import unittest

if __package__:
    from . import test_workbench as fixtures
else:
    import test_workbench as fixtures


class RequestOptions(unittest.TestCase):
    def setUp(self):
        self.client = fixtures.Workbench()
        self.addCleanup(self.client.doCleanups)
        self.client.setUp()
        self.request = self.client.request
        self.path, self.initial = self.client.create()
        self.question = dict(action="task", kind="request", actor="ai", title="Which chart edition?")

    def test_options_survive_restart_and_do_not_count_as_replies(self):
        before = self.request(self.path, dict(action="source", kind="note", title="Log", text="Spring."))
        reference = before["sources"][0]["id"]
        options = [dict(label=" 春季 ", detail=" 融冰前 ", source_id=reference), dict(label="Autumn")]
        asked = self.request(self.path, dict(self.question, options=options))
        task = asked["tasks"][-1]
        self.assertEqual(task["options"], [dict(label="春季", detail="融冰前", source_id=reference),
                                           dict(label="Autumn")])
        self.assertEqual(task["status"], "open")
        self.assertNotIn("source_id", task)
        self.assertEqual(asked["sources"], before["sources"])
        self.assertEqual(asked["events"][-1]["task_id"], task["id"])
        self.client.stop_server()
        self.client.start_server()
        self.assertEqual(self.request(self.path), asked)

        reply = self.request(self.path, dict(action="source", kind="note", title=task["title"],
                                             text="春季", task_id=task["id"], expected_task_status="open"))
        note = reply["sources"][-1]
        self.assertEqual(note["status"], "pending")
        self.assertNotEqual(note["id"], reference)
        self.assertEqual(reply["tasks"][-1], dict(task, status="doing", source_id=note["id"]))
        for key in ("ideas", "claims", "coverage", "setting", "map_overview"):
            self.assertEqual(reply[key], before[key])

    def test_plain_requests_unchanged_and_maximum_options_supported(self):
        plain = self.request(self.path, self.question)
        self.assertTrue(all("options" not in t for t in plain["tasks"]))
        options = [dict(label="A", detail=""), dict(label="B"), dict(label="C"), dict(label="D"),
                   dict(label="海" * 120, detail="潮" * 1000)]
        world = self.request(self.path, dict(self.question, title="Which survey?", options=options))
        self.assertEqual(world["tasks"][-1]["options"], options)

    def test_invalid_options_leave_manifest_unchanged(self):
        first = dict(label="Spring")
        bad_items = [None, 1, False, "Winter", [], {}, dict(label=" "), dict(label=True),
                     dict(label="x" * 121), dict(label=" Spring "), dict(label="sPRING"),
                     dict(label="B", detail=None), dict(label="B", detail=0),
                     dict(label="B", detail="x" * 1001), dict(label="B", source_id={}),
                     dict(label="B", source_id=" ")]
        bad_lists = [None, "AB", {"A": 1, "B": 2}, [], [first], [dict(label=str(i)) for i in range(6)]]
        for options in bad_lists + [[first, item] for item in bad_items]:
            with self.subTest(options=options):
                self.request(self.path, dict(self.question, options=options), expected=400)
        self.assertEqual(self.request(self.path), self.initial)

    def test_only_local_research_sources_can_be_linked(self):
        other, _ = self.client.create()
        foreign = self.request(other, dict(action="source", kind="note", title="Log", text="Fall."))
        local = self.request(self.path, dict(action="idea", text="A snowy coast."))
        for ref in (foreign["sources"][0]["id"], local["ideas"][0]["id"], local["tasks"][0]["id"]):
            options = [dict(label="Spring"), dict(label="Fall", source_id=ref)]
            self.request(self.path, dict(self.question, options=options), expected=404)
        self.assertEqual(self.request(self.path), local)

    def test_tasks_and_personal_prompts_cannot_carry_research_options(self):
        options = [dict(label="Spring"), dict(label="Fall")]
        for fields in (dict(action="task"), dict(action="task", kind="task"), dict(action="idea", kind="prompt")):
            self.request(self.path, dict(fields, title="Which season?", options=options), expected=400)
        self.assertEqual(self.request(self.path), self.initial)
