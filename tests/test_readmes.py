"""Check the language switcher and the path from each edition to a local AI."""

import hashlib
from html.parser import HTMLParser
from pathlib import Path
import re
import unittest

from docs import build_readme

ROOT = Path(__file__).resolve().parents[1]
HOME = "https://github.com/blessyou617/WorldCompiler"
LANGUAGES = ("en", "zh-CN", "zh-TW", "ja", "ko", "es", "pt-BR", "fr", "de")


class Images(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []
        self.sources = []

    def handle_starttag(self, tag, attrs):
        if tag == "img":
            self.images.append(dict(attrs))
        if tag == "source":
            self.sources.append(dict(attrs))


def webp_delays(data):
    """Read the duration in each top-level WebP animation frame, in ms."""
    offset = 12
    while offset + 8 <= len(data):
        size = int.from_bytes(data[offset + 4:offset + 8], "little")
        if data[offset:offset + 4] == b"ANMF":
            yield int.from_bytes(data[offset + 20:offset + 23], "little")
        offset += 8 + size + size % 2


class Readmes(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = (ROOT / "README.md").read_text(encoding="utf-8")
        cls.panels = re.split(r'^<details name="wc-language"(?: open)?>\n', cls.page, flags=re.M)[1:]

    def test_homepage_matches_standalone_editions(self):
        self.assertEqual(self.page, build_readme.render(), "Run python docs/build_readme.py")
        self.assertEqual(tuple(build_readme.LANGUAGES), LANGUAGES)
        self.assertEqual(len(self.panels), len(LANGUAGES))

    def test_language_switcher(self):
        self.assertEqual(self.page.count('<details name="wc-language" open>'), 1)
        self.assertNotRegex(self.page, r"\]\([^)]*/README\.[a-zA-Z-]+\.md")
        for code, panel in zip(LANGUAGES, self.panels):
            with self.subTest(code=code):
                summary, menu, *_ = panel.split("\n\n")
                self.assertTrue(summary.startswith("<summary>"))
                self.assertTrue(panel.strip().endswith("</details>"))
                key = f"wc-{code.lower()}"
                self.assertIn(f'<a id="{key}" name="user-content-{key}"></a>', menu)
                self.assertEqual(menu.count("]("), len(LANGUAGES) - 1)
                for other, name in build_readme.LANGUAGES.items():
                    if other == code:
                        self.assertIn(f"**{name}**", menu)
                    else:
                        self.assertIn(f"[{name}](#user-content-wc-{other.lower()})", menu)

    def test_world_tour_and_reduced_motion_alternative(self):
        seen = set()
        for code, panel in zip(LANGUAGES, self.panels):
            with self.subTest(code=code):
                parser = Images()
                parser.feed(panel)
                image, = parser.images
                still, animated = parser.sources
                self.assertTrue(image["alt"].strip())
                self.assertEqual(still["media"], "(prefers-reduced-motion: reduce)")
                self.assertEqual(animated["type"], "image/webp")
                prefix = "docs/images/worlds" + ("" if code == "en" else "." + code)
                for path, ext in [(image["src"], ".gif"), (still["srcset"], ".jpg"),
                                  (animated["srcset"], ".webp")]:
                    self.assertEqual(path, prefix + ext)
                    digest = hashlib.sha256((ROOT / path).read_bytes()).digest()
                    self.assertNotIn(digest, seen, f"Repeated artwork in {code}")
                    seen.add(digest)

                gif = (ROOT / image["src"]).read_bytes()
                self.assertTrue(gif.startswith(b"GIF89a") and gif.endswith(b";"))
                self.assertIn(b"NETSCAPE2.0\x03\x01\x00\x00", gif)
                # The tour encodes each GIF delay in a graphic control extension.
                delays = [int.from_bytes(pair, "little") * 10 for pair in
                          re.findall(rb"\x21\xf9\x04.(..).\x00\x2c", gif, re.S)]
                webp = (ROOT / animated["srcset"]).read_bytes()
                self.assertEqual(webp[8:12], b"WEBP")
                self.assertEqual(delays, list(webp_delays(webp)))
                self.assertEqual(len(delays), 208)
                self.assertEqual(sum(delays), 12_800)

    def test_single_copyable_prompt(self):
        for code, panel in zip(LANGUAGES, self.panels):
            with self.subTest(code=code):
                prompts = re.findall(r"^```text\n(.*?)^```$", panel, re.MULTILINE | re.DOTALL)
                self.assertEqual(len(prompts), 1)
                self.assertIn(HOME, prompts[0])
                self.assertIn("AGENTS.md", prompts[0])
                self.assertNotRegex(prompts[0], r"\[[^\]\n]+\]", "The prompt should work without edits")

    def test_every_language_invites_builders_and_links_the_agent_guide(self):
        for code, panel in zip(LANGUAGES, self.panels):
            with self.subTest(code=code):
                self.assertIn(f"]({HOME}/discussions)", panel.split("```text")[0])
                self.assertIn("](CONTRIBUTING.md)", panel)
                self.assertIn("](AGENTS.md)", panel)
