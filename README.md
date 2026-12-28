# WorldCompiler

Give your AI the name of a world. Its first job is to find what other people have already established. Its lasting contribution is a map that somebody else can read, question and extend.

WorldCompiler teaches that process and gives you a local browser workbench. You and your AI can read the same project records, follow research, request missing material and check where a geographic claim came from.

## Open the workbench

On Windows, double-click [start-workbench.cmd](start-workbench.cmd). On any supported system with Python 3.8 or later, run the following command from the repository root.

```sh
python workbench.py --open
```

The [local workbench](http://127.0.0.1:8765/) uses the Python standard library and a modern browser. Keep the service running while you work. No build step, model account or API key is required. The interface is in Chinese.

1. Choose **新建世界** to start from a name, or **打开示例世界** to explore the fictional Mist Isles. Click the world name at the top to switch projects.
2. Choose **添加资料** to add a file, link or note. In **资料库**, analyze **研究资料**, trace claims in **地理证据**, check gaps in **调查覆盖** and save optional ideas in **个人创想**.
3. Choose **AI 接入** on the cover to copy a project-specific instruction for your own AI. Follow its work in **动态** and find requests in **任务**. The workbench does not launch a model.
4. In **总览**, follow the citations in **世界设定** once your AI has summarized the research. When you have a working map, upload it as a source and choose **设置地图**. Use **标注工作点** to link locations to tasks in **地图概览**.

Read the [owner guide](docs/workbench.md) to change the cover, try a sample investigation and back up private files. Give a local AI the [API guide](docs/agent-api.md). Public indexing is deferred.

## Start mapping

Open the **[mapping guide](docs/mapping-guide.md)** with your AI. Either of these is enough to begin.

> Build a base map of [world name] using this guide. Start by looking for prior work. Show what the sources cover before designing geography.

> Take over [existing map] using this guide. Review its evidence and dependencies, preserve adopted values and keep additions separate from proposed corrections.

The guide includes templates for evidence, review, a missing-material request and a revision proposal. The [base map agreement](docs/base-map.md) explains what a handoff must preserve. No setup is needed to read the example.

## Try a handoff

Follow the two passes in **[Lanwan](examples/lanwan/README.md)**. Restore the frozen map before opening the later evidence. Decide what to inherit, what can be filled and what requires review. The exercise uses local observations with gaps, so it cannot support continuous terrain or first-person travel.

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
