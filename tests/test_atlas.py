"""Exercise the overview through the same isolated HTTP service as the browser."""

import json
import unittest

if __package__:
    from . import test_workbench as fixtures
else:
    import test_workbench as fixtures


class Atlas(unittest.TestCase):
    def setUp(self):
        # Reuse the HTTP fixture without inheriting and rerunning its test cases.
        self.client = fixtures.Workbench()
        self.addCleanup(self.client.doCleanups)
        self.client.setUp()
        self.request = self.client.request
        self.path, self.world = self.client.create()
        self.folder = self.client.root / self.world["id"]

    def update(self, action, **fields):
        data = dict(action=action, expected_revision=self.world["revision"], **fields)
        self.world = self.request(self.path, data)

    def reject(self, status, action, **fields):
        data = dict(action=action, expected_revision=self.world["revision"], **fields)
        self.request(self.path, data, expected=status)
        self.assertEqual(self.request(self.path), self.world)

    def analyzed_note(self):
        self.update("source", kind="note", title="Log", text="Two piers face north.")
        source_id = self.world["sources"][-1]["id"]
        self.update("analyze", source_id=source_id, summary="Two piers.")
        return source_id

    def upload(self, content=fixtures.PNG):
        self.world = self.request(self.path + "/files?name=chart.png", content)
        self.world.pop("_duplicate", None)
        return self.world["sources"][-1]

    def test_legacy_world_reads_without_migration_and_survives_restart(self):
        source_id = self.analyzed_note()
        manifest = self.folder / "world.json"
        legacy = self.world.copy()
        for key in ("setting", "map_overview"):
            self.assertIsNone(legacy.pop(key))
        original = json.dumps(legacy).encode()
        manifest.write_bytes(original)
        self.assertEqual(self.request(self.path), self.world)
        self.request(self.path + "/map", expected=404)
        self.assertEqual(manifest.read_bytes(), original)
        self.update("setting", source_ids=[source_id], text="Two piers.")
        source = self.upload()
        self.update("map_overview", source_id=source["id"], points=[])
        self.client.stop_server()
        self.client.start_server()
        self.assertEqual(self.request(self.path), self.world)
        self.assertEqual(self.request(self.path + "/map", image="image/png"), fixtures.PNG)

    def test_every_citation_requires_analyzed_research_from_this_world(self):
        local = self.analyzed_note()
        self.update("idea", text="A third pier would be nice.")
        idea = self.world["ideas"][0]["id"]
        pending = self.upload()["id"]
        path, _ = self.client.create("Elsewhere")
        foreign = self.request(path + "/files?name=chart.png", fixtures.PNG)["sources"][0]["id"]
        self.request(path, dict(action="analyze", source_id=foreign, summary="Foreign chart."))
        for ids, status in (([], 400), (local, 400), ([None], 400), ([local, local], 400),
                            ([local, pending], 400), ([idea], 404), ([foreign], 404)):
            with self.subTest(ids=ids):
                self.reject(status, "setting", source_ids=ids, text="Piers.")
                fact = dict(title="Port", text="Piers.", source_ids=ids)
                self.reject(status, "setting", source_ids=[local], text="Port.", facts=[fact])
        for facts in (None, ["Piers."], [dict(text="Piers.", source_ids=[local])]):
            self.reject(400, "setting", source_ids=[local], text="Port.", facts=facts)
        self.reject(404, "map_overview", source_id=foreign, points=[])

    def test_replacements_preserve_history_without_adopting_claims(self):
        source_id = self.analyzed_note()
        self.update("claim", source_id=source_id, basis="statement", locator="p. 1", text="Two piers.")
        self.update("review", claim_id=self.world["claims"][0]["id"], status="verified")
        chart = self.upload()
        self.update("analyze", source_id=chart["id"], summary="Two marked piers.")
        before = self.world
        fact = dict(title="Port", text="Two piers.", source_ids=[source_id, chart["id"]])
        self.update("setting", actor="ai", title="Log", text="Harbour.", source_ids=[source_id],
                    facts=[dict(fact, adopted=True)], adopted=True)
        entry = self.world["setting"]
        self.assertEqual(entry["based_on_revision"], before["revision"])
        self.assertEqual(entry["actor"], "ai")
        self.assertEqual(entry["facts"], [fact])
        self.assertNotIn("adopted", entry)
        self.assertFalse(entry["stale"])
        self.update("setting", text="Revised.", source_ids=[source_id])
        self.assertEqual(self.world["setting"]["facts"], [])
        self.assertEqual(self.world["setting"]["text"], "Revised.")
        snapshot = self.world["events"][-2]["setting"]
        self.assertEqual(snapshot, {key: value for key, value in entry.items() if key != "stale"})
        self.assertEqual(self.world["revision"], before["revision"] + 2)
        self.update("map_overview", source_id=chart["id"], points=[], adopted=True)
        self.assertNotIn("adopted", self.world["map_overview"])
        self.assertFalse(self.world["claims"][0]["adopted"])
        for key in ("sources", "claims", "coverage", "tasks"):
            self.assertEqual(self.world[key], before[key])

    def test_store_snapshots_are_independent_of_input_and_current_records(self):
        # JSON transport would conceal shared lists in the Python store's return value.
        source_id = self.analyzed_note()
        chart = self.upload()
        store = self.client.server.store
        fact = dict(title="Port", text="Two piers.", source_ids=[source_id])
        data = dict(action="setting", source_ids=[source_id], text="Port.", facts=[fact],
                    expected_revision=self.world["revision"])
        result = store.update(self.world["id"], data)
        data["source_ids"].clear()
        fact["source_ids"].clear()
        self.assertEqual(result["setting"]["source_ids"], [source_id])
        self.assertEqual(result["setting"]["facts"][0]["source_ids"], [source_id])
        result["setting"]["facts"][0]["text"] = "Draft correction."
        self.assertEqual(result["events"][-1]["setting"]["facts"][0]["text"], "Two piers.")

        point = dict(title="Pier", x=0.25, y=0.5)
        result = store.update(self.world["id"], dict(action="map_overview", source_id=chart["id"],
                                                     points=[point], expected_revision=result["revision"]))
        result["map_overview"]["points"][0]["x"] = 1
        self.assertEqual(result["events"][-1]["map_overview"]["points"][0]["x"], 0.25)

    def test_stale_is_derived_from_research_and_scope_only(self):
        source_id = self.analyzed_note()

        def refresh():
            self.update("setting", source_ids=[source_id], text="Two piers.")
            self.assertFalse(self.world["setting"]["stale"])

        refresh()
        self.update("idea", text="Add a pier.")
        task_id = self.world["tasks"][0]["id"]
        self.update("task_status", task_id=task_id, status="doing")
        self.assertFalse(self.world["setting"]["stale"])
        chart = self.upload()
        self.assertTrue(self.world["setting"]["stale"])
        refresh()
        # Attaching an existing file to a task adds no new research.
        self.world = self.request(self.path + "/files?name=copy.png&task_id=" + task_id, fixtures.PNG)
        self.assertTrue(self.world.pop("_duplicate"))
        self.assertFalse(self.world["setting"]["stale"])
        self.update("map_overview", source_id=chart["id"], points=[])
        self.assertFalse(self.world["setting"]["stale"])
        self.update("analyze", source_id=source_id, summary="Two north-facing piers.")
        self.assertTrue(self.world["setting"]["stale"])
        refresh()
        self.update("claim", source_id=source_id, text="Two piers.", basis="statement", locator="p. 1")
        self.assertTrue(self.world["setting"]["stale"])
        refresh()
        self.update("review", claim_id=self.world["claims"][0]["id"], status="disputed")
        self.assertTrue(self.world["setting"]["stale"])
        refresh()
        self.update("rename", name="Northern Sound", description="Winter.")
        self.assertTrue(self.world["setting"]["stale"])
        self.assertEqual(self.request(self.path), self.world)
        stored = json.loads((self.folder / "world.json").read_bytes())
        self.assertNotIn("stale", stored["setting"])

    def test_both_actions_require_the_current_revision(self):
        note = self.analyzed_note()
        chart = self.upload()
        for data in (dict(action="setting", source_ids=[note], text="Piers."),
                     dict(action="map_overview", source_id=chart["id"], points=[])):
            with self.subTest(action=data["action"]):
                self.request(self.path, data, expected=400)
                self.request(self.path, dict(data, expected_revision=True), expected=400)
                revision = self.world["revision"]
                self.update(**data)
                self.request(self.path, dict(data, expected_revision=revision), expected=409)
                self.assertEqual(self.request(self.path), self.world)

    def test_map_replacement_invalidates_old_image_url_and_preserves_points_in_history(self):
        self.world = self.request(self.path + "/cover", fixtures.WEBP)
        chart = self.upload()
        self.assertIsNone(self.world["map_overview"])
        self.request(self.path + "/map", expected=404)
        poll = self.path + "?since=" + str(self.world["revision"])
        point = dict(title="Pier", x=0, y=1, detail="Check alignment.")
        self.update("map_overview", actor="ai", source_id=chart["id"], points=[point])
        self.assertEqual(self.request(poll), self.world)
        self.assertEqual(self.request(self.path + "/cover", image="image/webp"), fixtures.WEBP)
        first = self.world["map_overview"]
        self.assertEqual(first["points"], [point])
        self.assertEqual(first["title"], chart["title"])
        self.assertEqual(first["sha256"], chart["sha256"])
        first_url = self.path + "/map?v=" + chart["id"]
        self.assertEqual(self.request(first_url, image="image/png"), fixtures.PNG)
        # A misleading extension must not control the inline MIME type.
        second = self.upload(fixtures.JPEG)
        self.update("map_overview", title="Revised chart", source_id=second["id"], points=[])
        snapshots = [e["map_overview"] for e in self.world["events"] if e["type"] == "map_overview"]
        self.assertEqual(snapshots, [first, self.world["map_overview"]])
        self.assertEqual(self.world["map_overview"]["points"], [])
        self.request(first_url, expected=409)
        second_url = self.path + "/map?v=" + second["id"]
        self.assertEqual(self.request(second_url, image="image/jpeg"), fixtures.JPEG)
        self.assertEqual(self.request(self.path + "/files/" + chart["id"], download=True), fixtures.PNG)

    def test_points_are_atomic_and_linked_tasks_cannot_move_to_ideas(self):
        self.update("task", kind="request", title="Find the chart legend.")
        task_id = self.world["tasks"][-1]["id"]
        chart = self.upload()["id"]
        point = dict(title="Pier", x=0.2, y=0.9, task_id=task_id)
        self.update("map_overview", source_id=chart, points=[point])
        self.assertEqual(self.world["map_overview"]["points"][0]["task_id"], task_id)
        self.reject(409, "move_request_to_ideas", task_id=task_id)
        _, other = self.client.create("Elsewhere")
        foreign = dict(point, task_id=other["tasks"][0]["id"])
        self.reject(404, "map_overview", source_id=chart, points=[foreign])
        for bad in (None, "0", True, False, -0.01, 1.01, float("nan"), float("inf")):
            for axis in ("x", "y"):
                with self.subTest(axis=axis, bad=bad):
                    invalid = dict(point, **{axis: bad})
                    self.reject(400, "map_overview", source_id=chart, points=[point, invalid])
        for points in (None, {}, [None], [dict(point, title=" ")], [dict(title="Pier", x=0.5)]):
            self.reject(400, "map_overview", source_id=chart, points=points)
        self.update("map_overview", source_id=chart, points=[])
        self.update("move_request_to_ideas", task_id=task_id)
        self.assertNotIn(task_id, [task["id"] for task in self.world["tasks"]])
        self.reject(404, "map_overview", source_id=chart, points=[point])

    def test_map_requires_an_intact_uploaded_image_even_after_publication(self):
        note = self.analyzed_note()
        self.reject(404, "map_overview", source_id=note, points=[])
        invalid = self.upload(b"not an image")
        self.reject(400, "map_overview", source_id=invalid["id"], points=[])
        self.request(self.path + "/map", expected=404)
        chart = self.upload()
        self.update("map_overview", source_id=chart["id"], points=[])
        file = self.folder / chart["path"]
        file.write_bytes(fixtures.JPEG)
        self.request(self.path + "/map", expected=409)
        self.reject(409, "map_overview", source_id=chart["id"], points=[])
        file.unlink()
        self.request(self.path + "/map", expected=404)
        self.reject(404, "map_overview", source_id=chart["id"], points=[])

        # An intact image must also match the fingerprint the points were published against.
        file.write_bytes(fixtures.PNG)
        self.world["map_overview"]["sha256"] = invalid["sha256"]
        (self.folder / "world.json").write_text(json.dumps(self.world), encoding="utf-8")
        self.request(self.path + "/map", expected=409)

    def test_long_source_titles_do_not_block_followup_point_edits(self):
        title = "a" * 210 + ".png"
        self.world = self.request(self.path + "/files?name=" + title, fixtures.PNG)
        chart = self.world["sources"][-1]
        self.update("map_overview", source_id=chart["id"], points=[])
        short = self.world["map_overview"]["title"]
        self.assertEqual(short, title[:200])
        self.update("map_overview", source_id=chart["id"], title=short,
                    points=[dict(title="Bridge", x=0.125, y=0.75)])
        self.assertEqual(self.world["sources"][-1]["title"], title)
