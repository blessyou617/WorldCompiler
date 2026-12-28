"""Exercise scene history and review flags in an isolated local workbench."""

import json
import unittest

from wc_agent import Client

if __package__:
    from . import test_workbench as fixtures
else:
    import test_workbench as fixtures


SCENE = dict(title="First light", text="A bell sounds across the harbour.")


class Scenes(unittest.TestCase):
    def setUp(self):
        self.workbench = fixtures.Workbench()
        self.addCleanup(self.workbench.doCleanups)
        self.workbench.setUp()
        self.request = self.workbench.request
        self.client = Client(port=self.workbench.server.server_port)
        self.act = self.client.act
        self.path, self.world = self.workbench.create()
        self.manifest = self.workbench.root / self.world["id"] / "world.json"

    def evidence(self, world):
        text = "From the pier, mist hides the foot of the tower."
        w = self.act(world, "source", kind="note", title="Log", text=text)
        source = w["sources"][0]["id"]
        w = self.act(w, "analyze", source_id=source, summary="A view across the harbour.")
        w = self.act(w, "claim", source_id=source, text=text, locator="Day 1", basis="statement")
        return w, source, w["claims"][0]["id"]

    def reject(self, w, status, **changes):
        data = dict(SCENE, action="scene", expected_revision=w["revision"])
        data.update(changes)
        with self.subTest(changes=changes):
            before = self.manifest.read_bytes()
            self.request(self.path, data, expected=status)
            self.assertEqual(self.manifest.read_bytes(), before)

    def test_legacy_read_and_memory_survive_restart_without_adding_evidence(self):
        w, source, _ = self.evidence(self.world)
        w = self.act(w, "setting", source_ids=[source], text="A tower faces the pier.")
        self.assertEqual(w["scenes"], [])
        legacy = json.loads(self.manifest.read_bytes())
        del legacy["scenes"]
        original = json.dumps(legacy).encode()
        self.manifest.write_bytes(original)
        self.assertEqual(self.request(self.path), w)
        self.assertEqual(self.manifest.read_bytes(), original)

        saved = self.act(w, "scene", **SCENE)
        entry, = saved["scenes"]
        event = saved["events"][-1]
        self.assertEqual((event["type"], event["actor"], event["scene_id"]), ("scene", "ai", entry["id"]))
        self.assertEqual(saved["revision"], w["revision"] + 1)
        self.assertTrue(entry["created_at"])
        for key, value in dict(SCENE, kind="memory", actor="ai", claim_ids=[], checks={}, stale=False).items():
            self.assertEqual(entry[key], value)
        for key in ("viewpoint", "landmark", "atmosphere", "lighting", "weather", "reveal", "invitation", "scope"):
            self.assertEqual(entry[key], "")
        for key in ("place_id", "target_id", "idea_id", "replaces"):
            self.assertNotIn(key, entry)
        for key in ("setting", "sources", "claims", "places", "relations", "ideas", "tasks", "coverage"):
            self.assertEqual(saved[key], w[key])
        self.assertNotIn("stale", json.loads(self.manifest.read_bytes())["scenes"][0])
        self.workbench.stop_server()
        self.workbench.start_server()
        self.assertEqual(self.request(self.path), saved)

    def test_replacements_preserve_earlier_versions_and_reject_forks_and_lost_updates(self):
        self.request(self.path, dict(SCENE, action="scene"), expected=400)
        self.reject(self.world, 400, expected_revision=True)
        w = self.act(self.world, "scene", **SCENE)
        first, = w["scenes"]
        self.reject(self.world, 409, replaces=first["id"], title="Written from an old copy")
        self.reject(w, 409)
        w = self.act(w, "scene", title="Second light", text="The bell falls silent.", kind="design",
                     replaces=first["id"])
        previous, current = w["scenes"]
        self.assertEqual(previous, first)
        self.assertNotEqual(current["id"], first["id"])
        self.assertEqual(current["replaces"], first["id"])
        self.reject(w, 409, replaces=first["id"], title="Third light")
        self.assertEqual(self.request(self.path), w)

    def test_references_require_local_analyzed_evidence_and_idea_notes(self):
        w, _, claim = self.evidence(self.world)
        w = self.act(w, "source", kind="note", title="Pending", text="The pier has gone.")
        w = self.act(w, "claim", source_id=w["sources"][-1]["id"], text="No pier.", locator="p1", basis="statement")
        pending = w["claims"][-1]["id"]
        w = self.act(w, "idea", kind="prompt", title="Which season?")
        self.reject(w, 400, idea_id=w["ideas"][0]["id"])
        self.reject(w, 400, kind="source")
        for ids in ([], claim, [claim, claim], [claim, pending], [False]):
            self.reject(w, 400, kind="source", claim_ids=ids)
        path, other = self.workbench.create()
        other, _, foreign = self.evidence(other)
        self.reject(w, 404, claim_ids=[claim, foreign])
        for key in ("place_id", "target_id", "idea_id", "replaces"):
            self.reject(w, 404, **{key: claim})
        self.assertEqual(self.request(path), other)

    def test_design_alone_cannot_be_published_as_a_reported_scene(self):
        w, source, claim = self.evidence(self.world)
        w = self.act(w, "claim", source_id=source, basis="design", text="A beacon flashes.", locator="draft")
        design = w["claims"][-1]["id"]
        self.reject(w, 400, kind="source", claim_ids=[design])
        w = self.act(w, "scene", kind="design", claim_ids=[design], **SCENE)
        w = self.act(w, "scene", kind="source", claim_ids=[claim], **SCENE)
        self.assertEqual([s["kind"] for s in w["scenes"]], ["design", "source"])

    def test_checks_require_detail_and_known_results_need_endpoints_and_evidence(self):
        w, _, claim = self.evidence(self.world)
        unknown = dict(result="unknown", detail="No heights.")
        for bad in (dict(title=" "), dict(title="x" * 201), dict(text=" "), dict(kind="fact"),
                    dict(scope=False), dict(adopted=True), dict(id=claim), dict(stale=False)):
            self.reject(w, 400, **bad)
        for bad in ([], dict(sound=unknown), dict(terrain="clear"), dict(terrain=dict(unknown, detail=" ")),
                    dict(terrain=dict(unknown, result="certain")), dict(terrain=dict(unknown, approved=True))):
            self.reject(w, 400, checks=bad)
        w = self.act(w, "scene", **SCENE, checks=dict(terrain=unknown))
        self.assertEqual(w["scenes"][0]["checks"]["terrain"], unknown)
        view = dict(viewpoint="Pier", landmark="Tower", claim_ids=[claim],
                    checks=dict(weather=dict(result="partial", detail="Mist hides the base.")))
        for key in ("viewpoint", "landmark", "claim_ids"):
            self.reject(w, 400, **{k: v for k, v in view.items() if k != key})
        w = self.act(w, "scene", **SCENE, **view)
        for key, value in view.items():
            self.assertEqual(w["scenes"][-1][key], value)

    def test_review_flags_follow_only_the_linked_claim_source_and_idea(self):
        w, source, claim = self.evidence(self.world)
        w = self.act(w, "idea", text="Hear the harbour bell.")
        idea = w["ideas"][0]["id"]
        w = self.act(w, "scene", **SCENE, idea_id=idea)
        w = self.act(w, "scene", title="Mist", text="The tower fades.", kind="source", claim_ids=[claim])
        w = self.act(w, "activity", state="idle", text="Wrote down the view.")
        w = self.act(w, "source", kind="note", title="Market", text="Closed.")
        self.assertEqual([s["stale"] for s in w["scenes"]], [False, False])
        w = self.act(w, "edit_idea", idea_id=idea, title="Sound", text="Hear the gulls.")
        self.assertEqual([s["stale"] for s in w["scenes"]], [True, False])
        w = self.act(w, "review", claim_id=claim, status="disputed")
        self.assertTrue(w["scenes"][1]["stale"])
        w = self.act(w, "scene", **SCENE, claim_ids=[claim], replaces=w["scenes"][1]["id"])
        self.assertEqual(w["scenes"][-1]["kind"], "source")
        self.assertFalse(w["scenes"][-1]["stale"])
        self.act(w, "analyze", source_id=source, summary="The log describes a different tower.")
        self.assertTrue(self.request(self.path)["scenes"][-1]["stale"])
        self.assertTrue(all("stale" not in s for s in json.loads(self.manifest.read_bytes())["scenes"]))

    def test_reordering_references_or_repeating_an_implicit_citation_is_not_a_revision(self):
        w, source, first = self.evidence(self.world)
        w = self.act(w, "claim", source_id=source, basis="observation", text="Mist above water.", locator="Plate 2")
        second = w["claims"][-1]["id"]
        view = dict(viewpoint="Pier", landmark="Tower")
        item = dict(result="partial", detail="The base is hidden.")
        w = self.act(w, "scene", **SCENE, **view, claim_ids=[first], checks=dict(weather=item))
        self.reject(w, 409, **view, claim_ids=[first], checks=dict(weather=dict(item, claim_ids=[first])))
        ids = [first, second]
        w = self.act(w, "scene", **SCENE, **view, claim_ids=ids, checks=dict(weather=dict(item, claim_ids=ids)))
        self.reject(w, 409, **view, claim_ids=ids[::-1], replaces=w["scenes"][-1]["id"],
                    checks=dict(weather=dict(item, claim_ids=ids[::-1])))

    def test_handoff_indexes_only_current_versions_and_omits_scene_text(self):
        w, _, claim = self.evidence(self.world)
        w = self.act(w, "scene", **SCENE, claim_ids=[claim])
        w = self.act(w, "scene", title="Mist", text="The tower fades.", kind="source", claim_ids=[claim])
        first, second = w["scenes"]
        w = self.act(w, "review", claim_id=claim, status="disputed")
        w = self.act(w, "scene", **SCENE, replaces=first["id"], claim_ids=[claim])
        latest = w["scenes"][-1]
        summary = self.client.summary(w, handoff=True)
        self.assertEqual(summary["scenes"], dict(
            url=summary["url"] + "#scenes", current_ids=[second["id"], latest["id"]], review_ids=[second["id"]]))
        self.assertNotIn(SCENE["text"], json.dumps(summary))
        self.assertEqual(self.request(self.path), w)

    def test_map_change_flags_checked_view_and_preserves_its_report(self):
        w, source, claim = self.evidence(self.world)
        w = self.act(w, "claim", source_id=source, text="The quay is level.", locator="Sheet 1", basis="statement")
        terrain = w["claims"][-1]["id"]
        w = self.act(w, "claim", source_id=source, text="A sail covers the tower.", locator="Frame 2", basis="observation")
        sail = w["claims"][-1]["id"]
        for name in ("Pier", "Tower"):
            w = self.act(w, "place", name=name, claim_ids=[claim])
        pier, tower = w["places"]
        checks = dict(terrain=dict(result="clear", detail="Flat quay.", claim_ids=[terrain]),
                      occlusion=dict(result="blocked", detail="Sail across the view.", claim_ids=[sail]),
                      weather=dict(result="partial", detail="Mist at water level.", claim_ids=[claim]),
                      lighting=dict(result="unknown", detail="No hour given."))
        view = dict(place_id=pier["id"], target_id=tower["id"], checks=checks, claim_ids=[claim, terrain, sail],
                    atmosphere="Quiet", lighting="Dawn", weather="Mist", reveal="A sail passes.",
                    invitation="Follow the pier.", scope="Spring")
        for refs in (None, [], ["absent"], [terrain, terrain], [False]):
            item = dict(result="clear", detail="Level")
            if refs is not None:
                item["claim_ids"] = refs
            self.reject(w, 400, **dict(view, checks=dict(terrain=item)))
        w = self.request(self.path + "/files?name=map.png", fixtures.PNG)
        chart = w["sources"][-1]["id"]
        w = self.act(w, "map_overview", source_id=chart, points=[])
        w = self.act(w, "scene", **SCENE, **view)
        w = self.act(w, "scene", title="Sound", text="A bell rings.", claim_ids=[claim])
        w = self.act(w, "map_overview", source_id=chart, points=[dict(title="Pier", x=0.2, y=0.5)])
        w = self.request(self.path + "/files?name=revised.jpg", fixtures.JPEG)
        self.assertEqual([s["stale"] for s in w["scenes"]], [False, False])
        w = self.act(w, "map_overview", source_id=w["sources"][-1]["id"], points=[])
        self.assertEqual([s["stale"] for s in w["scenes"]], [True, False])
        for key, value in view.items():
            self.assertEqual(w["scenes"][0][key], value)
