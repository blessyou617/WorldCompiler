# Bring a world you want to visit

Which road would you take if you could step into the map? A memory, a question or a name is enough to begin. You can work privately with [one prompt in your language](README.md). No GitHub post or coding experience is needed.

## Find someone who remembers the same place

Search [Discussions](https://github.com/blessyou617/WorldCompiler/discussions) for a place name, including its other spellings. If a conversation catches your eye, join it in your own language. Or [start with an idea](https://github.com/blessyou617/WorldCompiler/discussions/new?category=ideas).

> I want to follow the old coast road before the harbor flooded. Does anyone remember where the last stretch of dry land was?

If you want company, mention the world in the title. An edition or a rough time period helps people recognize the same place. A question about an original setting is welcome too.

Already drawing? [Show a map or field note](https://github.com/blessyou617/WorldCompiler/discussions/categories/show-and-tell) you can share, link to your public project and say where you would love a second pair of eyes. For help getting started, use [Q&A](https://github.com/blessyou617/WorldCompiler/discussions/categories/q-a).

## Help a map grow

- **A place you know.** Share a chapter, timestamp or other locator with the map's maintainers. Say what you saw and what you inferred. Keep conflicting accounts visible.
- **A world you want to build together.** Your AI can follow [AGENTS.md](AGENTS.md) to look for compatible maps and check their scope. Work on a local copy, credit the original and send proposed changes to that world's project. The [mapping guide](docs/mapping-guide.md) explains how to make a public world easier to find.
- **A method that travels.** If a technique could help other worlds, [compare it with existing tools](docs/tool-sharing.md). A small reproducible example often helps more than a new dependency.

Public posts are visible to everyone. Share only material you have permission to publish. Keep private drafts, uploads, access tokens and the entire `worlds/` directory local. Your AI should show you what it intends to send and where, then wait for your permission.

## Improve WorldCompiler

For a problem with the workbench or a gap that matters across worlds, [check existing issues](https://github.com/blessyou617/WorldCompiler/issues) and [pull requests](https://github.com/blessyou617/WorldCompiler/pulls). Describe what you tried, what happened and what you expected. A short invented example keeps real projects private.

For a patch, follow the [maintenance guide](AGENTS.md). Keep the change focused and include how you verified it. For a translation, edit the relevant `docs/README.<language>.md` and run `python docs/build_readme.py` from the repository root. Include the regenerated homepage. Run `python -m unittest discover -s tests -v`. For workbench UI changes, also run `node --test tests/test_views.mjs` with Node 22 and check the interaction in a browser.
