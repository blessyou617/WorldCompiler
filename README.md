# WorldCompiler

**Build a world from sources you can trace.** WorldCompiler is a local research workbench for you and your AI. Collect maps and notes, compare competing accounts, follow citations from a world summary, and mark work on a map you supply. Another contributor can pick up the investigation from the saved records.

[中文快速开始](docs/quickstart.zh-CN.md) · [Download ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) · [Workbench guide](docs/workbench.md) · [AI interface](docs/agent-api.md)

![Mist Isles, the fictional coastal setting in the sample project](web/mist.png)

The workbench runs on your computer. The interface is in Chinese. You can explore the sample without an AI account. Research and synthesis use **your own AI** with access to the project folder. Automated terrain generation and a public world index are future work.

## Get started

**With a local AI assistant** — Give it the instruction below, replacing `[world name]`. It needs permission to work with local files and run Python. A remote chat cannot open a link to your computer.

> Help me build [world name] with https://github.com/blessyou617/WorldCompiler. Use my existing checkout if available, or get a fresh copy. Read AGENTS.md and the mapping guide. Start the local workbench, check for an existing project and give me the exact project link. Begin with source research and report actual progress. Keep my files local.

**On your own** — Install [Python](https://www.python.org/downloads/) 3.8 or later and use a modern browser. There are no packages to install.

1. On GitHub, choose **Code → Download ZIP**. Extract the entire archive into a writable folder. Open the folder containing `workbench.py`. You can also run `git clone https://github.com/blessyou617/WorldCompiler.git` and enter the cloned folder.
2. **Windows** — Double-click `start-workbench.cmd` in the extracted folder. **macOS or Linux** — Run `python3 workbench.py --open` there in a terminal.
3. Keep the terminal open. If the browser did not open, visit [the local workbench](http://127.0.0.1:8765/) on the same computer. Opening `web/index.html` directly skips the server. Stop the server with Ctrl+C.

## Try one investigation

Choose **打开示例世界** (open sample). In **资料库 → 地理证据**, filter for **有争议**. Two chart notes place 钟礁 in different directions from the lighthouse. Open each claim and follow its source. Which observation would resolve the disagreement? The example preserves that question and includes no surveyed terrain.

For your own world, choose **新建世界** and enter a name. Add a file, link or note with **添加资料**. Use **AI 接入** to copy the instruction for this exact project. Watch **动态** for progress and **任务** for requests. In **总览**, inspect the sources behind **世界设定**. When you have a working map, use **设置地图 → 标注工作点** to link locations to tasks.

**Keep your work.** Projects live in `worlds/` inside your copy. Stop the server and back up the entire folder before replacing a download. A fresh download starts empty. Keep your projects and exports out of public commits. See [backup and recovery](docs/workbench.md).

## Start mapping

Open the **[mapping guide](docs/mapping-guide.md)** with your AI. Either of these is enough to begin.

> Build a base map of [world name] using this guide. Start by looking for prior work. Show what the sources cover before designing geography.

> Take over [existing map] using this guide. Review its evidence and dependencies, preserve adopted values and keep additions separate from proposed corrections.

The guide includes templates for evidence, review, a missing-material request and a revision proposal. The [base map agreement](docs/base-map.md) explains what a handoff must preserve. No setup is needed to read the example.

## Try a handoff

Follow the two passes in **[Lanwan](examples/lanwan/README.md)**. Restore the frozen map before opening the later evidence. Decide what to inherit, what can be filled and what requires review. The exercise uses local observations with gaps, so it cannot support continuous terrain or first-person travel.

Lanwan and Mist Isles are fictional exercises. Lanwan's provenance and review restrictions are part of the rehearsal. The packets contain descriptions supplied for the exercise. They include no underlying books or scans and grant no permission to redistribute third-party material. See [artwork notes](docs/artwork.md) for the bundled illustrations.

To check the repository from its root, run the following command with Python 3.8 or later. Only the standard library is needed.

```sh
python -m unittest discover -s tests -v
```

## Continue the project

| Read | Use it to |
| --- | --- |
| [Constitution](docs/constitution.md) | Check the twelve founder decisions and priorities. |
| [Product direction](docs/product.md) | Understand the local workbench and the proposed shared index. |
| [Vision and roadmap](docs/roadmap.md) | Understand the long-term goal and why the work is sequenced this way. |
| [Project status](docs/status.md) | See the verified scope, remaining gaps and next experiment. |
| [AGENTS.md](AGENTS.md) | Maintain this repository or contribute changes. |
