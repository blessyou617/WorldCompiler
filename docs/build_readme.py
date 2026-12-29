"""Build the repository homepage from the standalone language editions."""

from html import escape
from pathlib import Path
import posixpath
import re

DOCS = Path(__file__).resolve().parent
LANGUAGES = {
    "en": "English",
    "zh-CN": "简体中文",
    "zh-TW": "繁體中文",
    "ja": "日本語",
    "ko": "한국어",
    "es": "Español",
    "pt-BR": "Português (Brasil)",
    "fr": "Français",
    "de": "Deutsch",
}


def section(code, label):
    source = (DOCS / f"README.{code}.md").read_text(encoding="utf-8")
    _, body = source.strip().split("\n\n", 1)
    question = re.search(r"^\*\*(.+?)\*\*$", body, re.MULTILINE)
    if not question:
        raise ValueError(f"Missing introductory question in README.{code}.md")
    body = body.replace(question[0] + "\n\n", "", 1)
    body = re.sub(r'\]\((?![a-z]+:|#|/)([^)]+)\)',
                  lambda m: "](" + posixpath.normpath("docs/" + m[1]) + ")", body)
    body = body.replace('="images/', '="docs/images/')

    # GitHub prefixes custom IDs. The alias also works in unfiltered HTML.
    # A target inside the body reveals the selected panel on fragment navigation.
    key = f"wc-{code.lower()}"
    anchor = f'<a id="{key}" name="user-content-{key}"></a>'
    menu = " · ".join(
        f"**{name}**" if other == code else f"[{name}](#user-content-wc-{other.lower()})"
        for other, name in LANGUAGES.items()
    )
    default = " open" if code == "en" else ""
    return (
        f'<details name="wc-language"{default}>\n'
        f"<summary><strong>{escape(label)}</strong> · {escape(question[1])}</summary>\n\n"
        f"{anchor}{menu}\n\n{body}\n\n</details>"
    )


def render():
    header = "# WorldCompiler\n\n<!-- Edit docs/README.*.md and run python docs/build_readme.py -->"
    return header + "\n\n" + "\n\n".join(section(*item) for item in LANGUAGES.items()) + "\n"


if __name__ == "__main__":
    (DOCS.parent / "README.md").write_bytes(render().encode("utf-8"))
