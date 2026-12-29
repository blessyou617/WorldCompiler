"""Replay the Lanwan rehearsal from disk. No generator or repository metadata needed."""

import hashlib
import json
import math
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
LANWAN = ROOT / "examples" / "lanwan"


def load(path):
    return json.loads((LANWAN / path).read_text(encoding="utf-8"))


def replay(start, turn, end, hours):
    last_leg = math.dist(turn, end)
    path_km = (math.dist(start, turn) + last_leg) / 1000
    return {
        "last_leg_m": round(last_leg, 3),
        "endpoint_km": math.dist(start, end) / 1000,
        "path_km": round(path_km, 6),
        "speed_kmh": round(path_km / hours, 6),
    }


def depth(sample):
    if sample["bed_m"] is None or sample["water_m"] is None:
        return None
    return sample["water_m"] - sample["bed_m"]


class Repository(unittest.TestCase):
    def test_local_links_and_entry_points(self):
        entries = {ROOT / "README.md": "docs/mapping-guide.md", ROOT / "AGENTS.md": "docs/constitution.md"}
        for page in entries:
            self.assertTrue(page.is_file(), page)
        # Local projects may contain private uploads, including unrelated Markdown.
        pages = list(ROOT.glob("*.md"))
        for folder in ("docs", "examples"):
            pages.extend((ROOT / folder).rglob("*.md"))
        for page in pages:
            content = page.read_text(encoding="utf-8")
            links = re.findall(r"\]\(([^)]+)\)", content)
            for link in links:
                if link.startswith("#"):
                    self.assertRegex(content, rf'(?:id|name)="{re.escape(link[1:])}"', f"{page} -> {link}")
                elif "://" not in link:
                    self.assertTrue((page.parent / link).is_file(), f"{page} -> {link}")
            if page in entries:
                self.assertIn(entries[page], links)

    def test_frozen_files_match_inventory(self):
        inventory = (LANWAN / "v1.sha256").read_bytes()
        review = (LANWAN / "handoff/review.md").read_text(encoding="utf-8")
        self.assertIn(hashlib.sha256(inventory).hexdigest(), review)
        entries = [line.split(maxsplit=1) for line in inventory.decode("ascii").splitlines()]
        actual = [
            [hashlib.sha256(f.read_bytes()).hexdigest(), f.relative_to(LANWAN).as_posix()]
            for f in (LANWAN / "v1").rglob("*") if f.is_file()
        ]
        self.assertCountEqual(entries, actual)


class Lanwan(unittest.TestCase):
    def setUp(self):
        self.base = load("v1/map.json")
        self.evidence = load("v1/evidence.json")
        self.claims = self.evidence["claims"]
        self.incoming = load("handoff/incoming.json")
        self.new = self.incoming["claims"]
        self.section = self.base["section"]
        self.samples = self.section["samples"]
        self.route = self.base["route"]
        self.vertices = [self.base["points"][key]["xy_m"] for key in self.route["via"]]
        self.hours = self.claims["walk"]["hours"]

    def test_evidence_and_independence(self):
        self.assertEqual(self.incoming["base"], self.base["version"])
        self.assertEqual(self.incoming["world"], self.base["world"]["id"])
        for packet in (self.evidence, self.incoming):
            for claim in packet["claims"].values():
                self.assertIn(claim["source"], packet["sources"])
        origins = set()
        for name in self.route["journey_claims"]:
            source = self.claims[name]["source"]
            origins.add(self.evidence["sources"][source].get("retells", source))
        self.assertEqual(origins, {"log"})
        self.assertEqual(self.claims["retelling"]["repeats"], "walk")

    def test_survey_and_walk(self):
        for point in self.base["points"].values():
            self.assertEqual(point["xy_m"], self.claims[point["claim"]]["xy_m"])
        self.assertLess(self.vertices[0][0], self.vertices[-1][0])
        self.assertFalse(self.claims["walk"]["stops"])
        result = replay(*self.vertices, self.hours)
        self.assertEqual(result, {"last_leg_m": 5000, "endpoint_km": 6, "path_km": 10, "speed_kmh": 5})
        for field in ("endpoint_km", "path_km", "speed_kmh"):
            self.assertEqual(self.route["inference"][field], result[field])

    def test_partial_geography(self):
        for feature in (self.section, self.base["river"]):
            self.assertEqual(feature["east_of"], "P2")
            self.assertIsNone(feature["xy_m"])
        self.assertIsNone(self.base["river"]["width_m"])
        self.assertEqual(self.samples["west"]["land_m"], 3)
        self.assertNotIn("depth_m", self.samples["west"])
        for name, sample in self.samples.items():
            for ref in sample["claims"]:
                claim = self.claims[ref]
                self.assertEqual(claim["sample"], name)
                for key in claim.keys() & {"land_m", "bed_m", "water_m"}:
                    self.assertEqual(sample[key], claim[key])
        for name, expected in (("middle", 5), ("east", None)):
            self.assertEqual(depth(self.samples[name]), expected)
            self.assertEqual(self.samples[name]["depth_m"], expected)

    def test_addition_only_fills_matched_sample(self):
        addition = load("handoff/addition.json")
        self.assertEqual(addition["base"], self.base["version"])
        self.assertEqual(addition["status"], "pending review")
        expected = {"section": self.section["id"], "sample": "east", "time_id": self.section["time_id"]}
        self.assertEqual(addition["target"], expected)
        measurement = self.new["east_bed"]
        self.assertEqual({k: measurement[k] for k in expected}, expected)
        east = self.samples["east"]
        self.assertEqual(addition["requires"], east)
        self.assertIsNone(east["bed_m"])
        patch = addition["proposed"]
        self.assertEqual(patch, {
            "bed_m": measurement["bed_m"], "depth_m": 3,
            "depth_basis": "inference", "claims": east["claims"] + ["east_bed"],
        })
        self.assertEqual(depth({**east, **patch}), patch["depth_m"])

    def test_revision_is_a_separate_scenario(self):
        revision = load("handoff/revision.json")
        self.assertEqual(revision["base"], self.base["version"])
        self.assertEqual(revision["status"], "pending evidence and review")
        self.assertEqual(revision["target"], "points.P2.xy_m")
        start, turn, old = self.vertices
        lead = self.new[revision["candidate"]["claim"]]
        new = lead["xy_m"]
        self.assertEqual((lead["point"], lead["status"]), ("P2", "unverified"))
        self.assertEqual(revision["current"]["xy_m"], old)
        self.assertEqual(revision["candidate"]["xy_m"], new)
        self.assertEqual((old, new), ([6000, 0], [6500, 0]))
        self.assertEqual(math.dist(old, new), revision["displacement_m"])
        for label, end in (("current", old), ("candidate", new)):
            effects = revision["effects"]
            self.assertEqual(effects[self.route["id"]][label], replay(start, turn, end, self.hours))
            axes = list(zip(start, turn, end))
            bounds = [[op(axis) for axis in axes] for op in (min, max)]
            self.assertEqual(effects["coverage.located_bounds_xy_m"][label], bounds)
