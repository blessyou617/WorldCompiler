"""Check the path from each GitHub landing page to a local agent."""

from html.parser import HTMLParser
from pathlib import Path
import posixpath
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
PAGES = {
    "English": "README.md",
    "简体中文": "docs/README.zh-CN.md",
    "繁體中文": "docs/README.zh-TW.md",
    "日本語": "docs/README.ja.md",
    "한국어": "docs/README.ko.md",
    "Español": "docs/README.es.md",
    "Português (Brasil)": "docs/README.pt-BR.md",
    "Français": "docs/README.fr.md",
    "Deutsch": "docs/README.de.md",
}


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


class Readmes(unittest.TestCase):
    def test_language_switcher(self):
        for current, page in PAGES.items():
            with self.subTest(page=page):
                content = (ROOT / page).read_text(encoding="utf-8")
                self.assertIn(f"**{current}**", content)
                for language, target in PAGES.items():
                    if language != current:
                        path = posixpath.relpath(target, posixpath.dirname(page) or ".")
                        self.assertIn(f"[{language}]({path})", content)

    def test_world_tour_and_reduced_motion_alternative(self):
        for page in PAGES.values():
            with self.subTest(page=page):
                parser = Images()
                parser.feed((ROOT / page).read_text(encoding="utf-8"))
                image, = parser.images
                still, = parser.sources
                self.assertTrue(image["alt"].strip())
                self.assertEqual(still["media"], "(prefers-reduced-motion: reduce)")
                for path, filename in [(image["src"], "worlds.gif"), (still["srcset"], "worlds.jpg")]:
                    asset = posixpath.normpath(posixpath.join(posixpath.dirname(page), path))
                    self.assertEqual(asset, "docs/images/" + filename)
                    self.assertTrue((ROOT / asset).is_file(), path)

        animation = (ROOT / "docs/images/worlds.gif").read_bytes()
        self.assertTrue(animation.startswith(b"GIF89a"))
        self.assertIn(b"NETSCAPE2.0\x03\x01\x00\x00", animation)
        self.assertTrue(animation.endswith(b";"))

    def test_single_copyable_prompt(self):
        for page in PAGES.values():
            with self.subTest(page=page):
                content = (ROOT / page).read_text(encoding="utf-8")
                prompts = re.findall(r"^```text\n(.*?)^```$", content, re.MULTILINE | re.DOTALL)
                self.assertEqual(len(prompts), 1)
                self.assertIn("https://github.com/blessyou617/WorldCompiler", prompts[0])
                self.assertIn("AGENTS.md", prompts[0])
                self.assertNotRegex(prompts[0], r"\[[^\]\n]+\]", "The prompt should work without edits")
