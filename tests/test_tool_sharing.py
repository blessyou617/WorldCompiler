"""Check the public tool example and discovery links without fetching or running a tool."""

import json
import math
from pathlib import Path
import re
import unittest
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]
GUIDE = (ROOT / "docs/tool-sharing.md").read_text(encoding="utf-8")
EXAMPLE = ROOT / "examples/tool-sharing/worldcompiler-tool.json"


class ToolSharing(unittest.TestCase):
    def test_discovery_queries_include_public_forks_and_a_readme_fallback(self):
        links = re.findall(r"\]\((https://github\.com/search\?[^)]+)\)", GUIDE)
        queries = set()
        for link in links:
            params = parse_qs(urlsplit(link).query)
            self.assertEqual(params["type"], ["repositories"])
            query, = params["q"]
            self.assertIn(query, GUIDE)
            queries.add(query)
        self.assertIn("topic:worldcompiler-tool is:public fork:true", queries)
        self.assertIn(f'"{EXAMPLE.name}" in:readme is:public fork:true', queries)

    def test_example_identifies_the_convention_and_keeps_licensing_open(self):
        example = json.loads(EXAMPLE.read_text(encoding="utf-8"))
        self.assertEqual(example["marker"], "github.com/blessyou617/WorldCompiler/tool/v1")
        self.assertIn(example["marker"], GUIDE)
        self.assertIn(EXAMPLE.relative_to(ROOT).as_posix(), GUIDE)
        self.assertIsNone(example["license"])
        for key in ("name", "version", "operations", "inputs", "outputs", "limits"):
            self.assertTrue(example[key])

    def test_same_coordinates_need_unit_context_and_ordered_segments(self):
        example = json.loads(EXAMPLE.read_text(encoding="utf-8"))
        cases = {case["input"]["unit"]: case for case in example["cases"]}
        points = cases["cm"]["input"]["points"]
        self.assertEqual(points, cases["px"]["input"]["points"])
        span = math.dist(points[0], points[-1]) / 100
        length = sum(math.dist(a, b) for a, b in zip(points, points[1:])) / 100
        self.assertGreater(length, span)
        self.assertEqual(cases["cm"]["expected"], {"route_m": length, "endpoint_m": span})
        self.assertEqual(cases["px"]["expected"], {"route_m": None, "endpoint_m": None})
