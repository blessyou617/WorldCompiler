# [WorldCompiler](https://github.com/blessyou617/WorldCompiler#user-content-wc-en) · English

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/worlds.jpg">
    <source type="image/webp" srcset="images/worlds.webp">
    <img src="images/worlds.gif" width="100%" alt="A tour of Aincrad, Orth, the Stone Bridge, Water Seven, Shiganshina, Hoenn, the Shire and Hogwarts.">
  </picture>
</p>

**If you could step into a world you love, where would you go first?**

Walk the rim of Aincrad’s first floor. Chart a sea route through Hoenn. Or start with the village you sketched in a notebook.

WorldCompiler is a local worldbuilding workbench for mapping fictional worlds. Bring a game, an anime, a manga, a novel or a world of your own. Your AI compares clues across chapters, scenes and maps. Together you can trace a road back to its source and leave a map someone else can continue.

Looking for company? [Tell us which road you’d take](https://github.com/blessyou617/WorldCompiler/discussions) and what you hope to see around the bend. Someone else may be dreaming of the same journey.

[What's new in WorldCompiler](../CHANGELOG.md)

## Start with one prompt

Send this to an AI that can edit files and run commands on your computer. It can follow the [agent guide](../AGENTS.md) from just a world name. Add a favorite place now or wait for it to ask.

```text
Help me build a world using AGENTS.md at https://github.com/blessyou617/WorldCompiler
Confirm which world I mean, handle local setup and look for an existing project to build on.
Start with the geography and send me the workbench link.
```

If others are mapping the same world and era, your AI looks for a compatible map and a useful gap to fill. Say “independent project” to work separately. Your files stay local. Sharing a contribution requires your permission.

**What you'll see**

1. **A world takes shape.** Your AI checks existing work and brings back a summary. Open a citation to see where a detail came from. Unknowns and conflicting accounts stay visible.
2. **A decision you can inspect.** One map shows a bridge. A later edition shows a ferry. If the period matters, your AI can show both accounts side by side in chat or send a link to a comparison in the workbench. Choose, add context or defer. Your AI can keep working elsewhere.
3. **A map you can return to.** Once you or your AI select a working map, numbered points connect places to tasks. Save a personal idea separately, then let another AI pick up the same records.

**What might make you take a detour?** Record a scene in **资料库 → 场景与氛围**. Open the [interactive sight lines](../examples/scenes/profile.html) locally to compare two evenings at the same fork. A walker stays until dark watching a strip of gold. The following evening, mist swallows the far bank.

The workbench is in Chinese. Your AI guides you in your language. If you dream of playing in this world one day, start with places, routes and elevations that future tools can use. The workbench organizes evidence and displays supplied maps. It does not generate a playable game.

<details>
<summary><strong>Try it without an AI</strong></summary>

[Download the ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) and extract it. Use [Python](https://www.python.org/downloads/) 3.8+ and a modern browser. On Windows, run `start-workbench.cmd`. On macOS or Linux, run `python3 workbench.py --open` from the extracted folder. Keep the terminal open.

Choose **打开示例世界** (open sample), then **资料库 → 地理证据 → 有争议**. Two records disagree about the direction of a reef from a lighthouse. Open each source and decide what evidence would settle it.

Stop the server with Ctrl+C. Back up the entire `worlds/` folder before changing copies. Keep it out of public commits.

</details>

<details>
<summary><strong>How mapmakers and AI agents work together</strong></summary>

The [mapping guide](mapping-guide.md) covers fictional geography, from checking the scale of fantasy maps to comparing different editions of the same place. The [scene guide](scene-guide.md) connects a view you remember to the terrain, weather and light that could make it possible.

[Local workbench](workbench.md) · [Reuse maps, data and tools](reuse.md) · [Share a tool on GitHub](tool-sharing.md) · [AI interface](agent-api.md) · [Base map agreement](base-map.md)

Follow the [Lanwan handoff](../examples/lanwan/README.md) to recover a frozen map and propose a correction without overwriting earlier work. Both Lanwan and Mist Isles are fictional exercises. The packets contain descriptions supplied for the exercise, with no underlying books or scans.

[Founding decisions](constitution.md) · [Product](product.md) · [Roadmap](roadmap.md) · [Verified scope](status.md) · [Contributing](../CONTRIBUTING.md)

</details>

*[The eight worlds and their image credits](artwork.md)*
