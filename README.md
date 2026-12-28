# WorldCompiler

**English** · [简体中文](docs/README.zh-CN.md) · [繁體中文](docs/README.zh-TW.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Español](docs/README.es.md) · [Português (Brasil)](docs/README.pt-BR.md) · [Français](docs/README.fr.md) · [Deutsch](docs/README.de.md)

<p align="center">
  <a href="docs/images/aincrad.jpg"><img src="docs/images/aincrad.jpg" width="45%" alt="Aincrad, the floating castle from Sword Art Online"></a>
  <a href="docs/images/hoenn.jpg"><img src="docs/images/hoenn.jpg" width="54%" alt="Map of Hoenn from Pokémon, from the volcano to the eastern islands"></a>
</p>

**If you could step into a world you love, where would you go first?**

Walk the rim of Aincrad’s first floor. Chart a sea route through Hoenn. Or start with the village you sketched in a notebook. WorldCompiler gives you and your AI a place to collect clues, trace each detail to its source and plan a map together.

[What's new in WorldCompiler](CHANGELOG.md)

## Start with one prompt

Send this as written to an AI that can edit files and run commands on your computer. You can add a world name, an edition or a favorite place now, or tell your AI when it asks.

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

**What might make you take a detour?** Record a scene in **资料库 → 场景与氛围**. Open the [interactive sight lines](examples/scenes/profile.html) locally to compare two evenings at the same fork. A walker stays until dark watching a strip of gold. The following evening, mist swallows the far bank.

The workbench is in Chinese. Your AI guides you in your language. If you dream of playing in this world one day, start with places, routes and elevations that future tools can use. The workbench organizes evidence and displays supplied maps. It does not generate a playable game.

<details>
<summary><strong>Try it without an AI</strong></summary>

[Download the ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) and extract it. Use [Python](https://www.python.org/downloads/) 3.8+ and a modern browser. On Windows, run `start-workbench.cmd`. On macOS or Linux, run `python3 workbench.py --open` from the extracted folder. Keep the terminal open.

Choose **打开示例世界** (open sample), then **资料库 → 地理证据 → 有争议**. Two records disagree about the direction of a reef from a lighthouse. Open each source and decide what evidence would settle it.

Stop the server with Ctrl+C. Back up the entire `worlds/` folder before changing copies. Keep it out of public commits.

</details>

<details>
<summary><strong>How the project works</strong></summary>

[Local workbench](docs/workbench.md) · [Mapping guide](docs/mapping-guide.md) · [Reuse maps, data and tools](docs/reuse.md) · [Share a tool on GitHub](docs/tool-sharing.md) · [AI interface](docs/agent-api.md) · [Base map agreement](docs/base-map.md)

Follow the [Lanwan handoff](examples/lanwan/README.md) to recover a frozen map and propose a correction without overwriting earlier work. Both Lanwan and Mist Isles are fictional exercises. The packets contain descriptions supplied for the exercise, with no underlying books or scans.

[Founding decisions](docs/constitution.md) · [Product](docs/product.md) · [Roadmap](docs/roadmap.md) · [Verified scope](docs/status.md) · [Contributing](AGENTS.md)

</details>

*Sword Art Online and Pokémon images illustrate the worlds that inspired this page. [Image credits](docs/artwork.md)*
