"""Exercise place and relation handoffs through an isolated local workbench."""

import hashlib
import json
import unittest

if __package__:
    from . import test_workbench as fixtures
else:
    import test_workbench as fixtures


class Geography(unittest.TestCase):
    def setUp(self):
        self.client = fixtures.Workbench()
        self.addCleanup(self.client.doCleanups)
        self.client.setUp()
        self.request = self.client.request
        self.path, self.world = self.client.create()
        self.manifest = self.client.root / self.world["id"] / "world.json"
        self.update("source", kind="note", title="Log", text="Headland lies north of Port.")
        self.source = self.world["sources"][0]["id"]
        self.update("analyze", source_id=self.source, summary="Two named places.")
        self.update("claim", source_id=self.source, basis="statement", locator="Day 1",
                    text="Headland lies north of Port.")
        self.claim = self.world["claims"][0]["id"]

    def update(self, action, **fields):
        data = dict(action=action, expected_revision=self.world["revision"], **fields)
        self.world = self.request(self.path, data)
        return self.world["events"][-1]

    def reject(self, status, **data):
        data.setdefault("expected_revision", self.world["revision"])
        before = self.manifest.read_bytes()
        self.request(self.path, data, expected=status)
        self.assertEqual(self.manifest.read_bytes(), before)

    def pair(self):
        first = self.update("place", name="Headland", claim_ids=[self.claim])["place_id"]
        second = self.update("place", name="Port", claim_ids=[self.claim])["place_id"]
        return dict(from_id=first, to_id=second, predicate="north_of", claim_ids=[self.claim])

    def test_provenance_history_preserves_original_and_requires_current_revision(self):
        self.world = self.request(self.path + "/files?name=chart.png", fixtures.PNG)
        source = self.world["sources"][-1]
        source_id = source["id"]
        payload = dict(action="provenance", source_id=source_id, credit="Chart Office", usage="Review locally")
        self.request(self.path, payload, expected=400)
        self.reject(400, action="provenance", source_id=source_id, credit=" ")
        self.reject(404, action="provenance", source_id=self.claim, reference="Index")
        self.reject(400, action="provenance", source_id=source_id, published="X" * 101)
        first = self.update(**payload, actor="ai", published="c. 1950", reference="Archive 4")
        self.assertEqual(first["actor"], "ai")
        self.assertEqual(first["provenance"]["usage"], "Review locally")
        self.reject(409, **payload, expected_revision=self.world["revision"] - 1)
        revised = self.update("provenance", source_id=source_id, usage="Access limited")
        current = self.world["sources"][-1]
        self.assertEqual(current["provenance"], {**first["provenance"], "usage": "Access limited"})
        self.assertEqual(revised["provenance"], current["provenance"])
        self.assertEqual({k: v for k, v in current.items() if k != "provenance"}, source)
        before = self.world
        self.update("provenance", source_id=source_id, usage="Access limited")
        self.assertEqual(self.world, before)
        self.assertEqual(self.request(self.path + "/files/" + source_id, download=True), fixtures.PNG)
        self.assertEqual(self.request(self.path)["events"][-2], first)

    def test_legacy_setting_stays_current_until_geography_changes(self):
        self.update("setting", source_ids=[self.source], text="Port and Headland.")
        legacy = json.loads(self.manifest.read_bytes())
        for key in ("places", "relations"):
            legacy.pop(key, None)
        # Reproduce the pre-geography fingerprint independently of the current implementation.
        scope = [legacy[k] for k in ("name", "description", "sources", "claims")]
        encoded = json.dumps(scope, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
        digest = hashlib.sha256(encoded.encode("utf-8")).hexdigest()
        self.assertEqual(legacy["setting"]["library_sha256"], digest)
        original = json.dumps(legacy).encode("utf-8")
        self.manifest.write_bytes(original)
        self.world = self.request(self.path)
        self.assertEqual(self.world["places"], [])
        self.assertEqual(self.world["relations"], [])
        self.assertFalse(self.world["setting"]["stale"])
        self.assertEqual(self.manifest.read_bytes(), original)

        relation = self.pair()
        self.assertTrue(self.world["setting"]["stale"])
        self.update("setting", source_ids=[self.source], text="Two identified places.")
        self.assertFalse(self.world["setting"]["stale"])
        self.update("relation", **relation)
        self.assertTrue(self.world["setting"]["stale"])
        self.update("setting", source_ids=[self.source], text="Headland lies north of Port.")
        self.assertFalse(self.request(self.path)["setting"]["stale"])

    def test_preserves_claims_and_map_through_conflicts_and_restart(self):
        self.world = self.request(self.path + "/files?name=chart.png", fixtures.PNG)
        self.update("map_overview", source_id=self.world["sources"][-1]["id"],
                    points=[dict(title="Check Port", x=0.25, y=0.5)])
        self.update("claim", source_id=self.source, basis="inference", locator="Day 1",
                    text="The two names might be reversed.")
        disputed = self.world["claims"][-1]["id"]
        self.update("review", claim_id=disputed, status="disputed")
        before = self.world
        relation = self.pair()
        scope = dict(edition="Log", period="Spring", scenario="Draft", conditions="Low tide")
        event = self.update("relation", actor="ai", **scope, **relation)
        first = self.world["relations"][0]
        self.assertEqual((first["id"], first["actor"]), (event["relation_id"], "ai"))
        self.assertEqual(first["claim_ids"], [self.claim])
        for key, value in scope.items():
            self.assertEqual(first[key], value)
        opposing = dict(relation, predicate="south_of", claim_ids=[disputed])
        self.update("relation", **dict(scope, period="Winter"), **opposing)
        self.assertEqual(self.world.get("relation_checks", []), [])
        last = self.update("relation", **scope, **opposing)
        check, = self.world["relation_checks"]
        self.assertEqual(check["kind"], "cycle")
        self.assertCountEqual(check["relation_ids"], [first["id"], last["relation_id"]])
        self.assertEqual(self.world["relations"][0], first)
        self.assertEqual(self.world["relations"][-1]["claim_ids"], [disputed])
        for key in ("sources", "claims", "tasks", "ideas", "coverage", "map_overview"):
            self.assertEqual(self.world[key], before[key])
        self.assertEqual(self.world["events"][:len(before["events"])], before["events"])
        self.assertEqual(self.world["revision"], before["revision"] + 5)
        self.assertNotIn("relation_checks", json.loads(self.manifest.read_bytes()))
        self.client.stop_server()
        self.client.start_server()
        self.assertEqual(self.request(self.path), self.world)
        self.assertEqual(self.request(self.path + "/map", image="image/png"), fixtures.PNG)

    def test_claims_must_point_to_local_analyzed_sources(self):
        relation = self.pair()
        self.update("source", kind="note", title="Unexamined", text="Another headland.")
        self.update("claim", source_id=self.world["sources"][-1]["id"],
                    text="Another headland.", locator="p. 1", basis="statement")
        pending = self.world["claims"][-1]["id"]
        self.update("idea", text="Add a ferry.")
        idea = self.world["ideas"][0]["id"]
        path, _ = self.client.create("Another coast")
        other = self.request(path, dict(action="source", kind="note", title="Directory", text="Port."))
        source_id = other["sources"][0]["id"]
        self.request(path, dict(action="analyze", source_id=source_id, summary="Names a harbour."))
        other = self.request(path, dict(action="claim", source_id=source_id, text="Port.",
                                        locator="Line 1", basis="statement"))
        foreign = other["claims"][0]["id"]
        bad_ids = [([], 400), (self.claim, 400), ([{}], 400), ([self.claim] * 2, 400),
                   ([str(i) for i in range(101)], 400),
                   ([self.claim, pending], 400), ([idea], 404), ([foreign], 404), ([self.source], 404)]
        relation.pop("claim_ids")
        for data in (dict(action="place", name="Island"), dict(action="relation", **relation)):
            self.reject(400, **data)
            for ids, status in bad_ids:
                with self.subTest(action=data["action"], ids=ids):
                    self.reject(status, **dict(data, claim_ids=ids))
        other = self.request(path, dict(action="place", name="Port", claim_ids=[foreign],
                                        expected_revision=other["revision"]))
        for key in ("from_id", "to_id"):
            self.reject(404, action="relation", claim_ids=[self.claim],
                        **dict(relation, **{key: other["places"][0]["id"]}))
        self.assertEqual(self.request(path), other)

    def test_places_use_ids_even_for_homonyms_and_keep_aliases(self):
        data = dict(name="Port", aliases=["北港", "North Port"], kind="town", claim_ids=[self.claim])
        event = self.update("place", actor="ai", **data)
        first = self.world["places"][0]
        self.assertEqual((first["id"], first["actor"]), (event["place_id"], "ai"))
        self.assertEqual(first["aliases"], data["aliases"])
        self.reject(409, action="place", **dict(data, aliases=list(reversed(data["aliases"]))))
        self.update("place", name="Port", kind="bay", claim_ids=[self.claim])
        self.assertNotEqual(first["id"], self.world["places"][1]["id"])
        self.assertEqual(first, self.world["places"][0])
        for aliases in ("Port", [" "], ["port"], ["Bay", " BAY "], ["x" * 201], list(map(str, range(51)))):
            with self.subTest(aliases=aliases):
                self.reject(400, action="place", **dict(data, aliases=aliases))
        for bad in (dict(name=" "), dict(name="x" * 201), dict(kind="x" * 81), dict(adopted=True)):
            self.reject(400, action="place", **dict(data, **bad))

    def test_requires_current_revision_and_rejects_replays(self):
        relation = self.pair()
        for data in (dict(action="place", name="Island", claim_ids=[self.claim]),
                     dict(action="relation", **relation)):
            with self.subTest(action=data["action"]):
                self.request(self.path, data, expected=400)
                self.reject(400, expected_revision=True, **data)
                revision = self.world["revision"]
                self.update("activity", actor="ai", state="idle", text="Checked log.")
                self.reject(409, expected_revision=revision, **data)
                self.update(**data)
                self.reject(409, **data)

    def test_bounds_and_units_are_explicit_and_typed(self):
        relation = self.pair()
        bounds = dict(min=0, max=1.25, unit="m")
        for bad in (dict(to_id=relation["from_id"]), dict(predicate="unknown"), dict(bounds=bounds),
                    dict(period=False), dict(conditions="a" * 2001), dict(basis="statement")):
            self.reject(400, action="relation", **dict(relation, **bad))
        for predicate, unit in (("distance", "m"), ("route_length", "m"), ("travel_time", "h")):
            data = dict(relation, predicate=predicate)
            with self.subTest(predicate=predicate):
                self.reject(400, action="relation", **data)
                valid = dict(bounds, unit=unit)
                for bad in (None, {}, dict(min=0, max=1), dict(valid, unit="h" if unit == "m" else "m"),
                            dict(valid, min=True), dict(valid, min=-1), dict(valid, max="1"),
                            dict(valid, min=2), dict(valid, min=float("nan")), dict(valid, max=float("inf")),
                            dict(valid, max=10 ** 400)):
                    self.reject(400, action="relation", bounds=bad, **data)
                self.update("relation", bounds=valid, **data)
                self.assertEqual(self.world["relations"][-1]["bounds"], valid)
        self.assertEqual(self.world.get("relation_checks", []), [])
        self.update("relation", **dict(relation, predicate="distance"), bounds=dict(min=2, max=2, unit="m"))
        issue, = self.world["relation_checks"]
        self.assertEqual(issue["kind"], "disjoint")
        self.assertCountEqual(issue["relation_ids"], [self.world["relations"][i]["id"] for i in (0, 3)])
        self.assertEqual(self.request(self.path), self.world)
