# WorldCompiler

Give your AI the name of a world. Its first job is to find what other people have already established. Its lasting contribution is a map that somebody else can read, question and extend.

WorldCompiler teaches that process. The first phase provides an English field guide, a minimum agreement for physical geography and a small, offline handoff exercise. The map records actual positions, elevations and water observations wherever the evidence allows.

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
| [Vision and roadmap](docs/roadmap.md) | Understand the long-term goal and why the work is sequenced this way. |
| [Project status](docs/status.md) | See the verified scope, remaining gaps and next experiment. |
| [AGENTS.md](AGENTS.md) | Maintain this repository or contribute changes. |
