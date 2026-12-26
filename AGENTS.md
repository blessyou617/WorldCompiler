# Working on WorldCompiler

This is the maintainer entry point. If a user gives you a world name or a map to extend, follow the [mapping guide](docs/mapping-guide.md). A user does not need to set up a development environment to begin research.

## Before editing

1. Read the [twelve decisions](docs/constitution.md), [vision and roadmap](docs/roadmap.md) and [current status](docs/status.md). Check the working tree, existing contributions and open proposals. Preserve unrelated edits and history.
2. Identify the active task and the adopted version, if any. Treat a roadmap entry as future work until it is explicitly in scope. For this first phase, focus on the method, minimum handoff and one [Lanwan rehearsal](examples/lanwan/README.md).
3. Check the [base map agreement](docs/base-map.md) before changing data. Review existing solutions and prefer reuse when it preserves evidence, attribution and geographic meaning.

## Keep changes recoverable

- Write documentation and code in English by default. Keep source names, quotations and identifiers in their original language when needed for traceability. Communicate with the project owner in Chinese.
- Maintain each rule in one place. Put founder commitments in the constitution, field procedures in the guide, data semantics in the agreement and verified results in status. Link to them from new entry points.
- Keep source material separate from interpretation. Record uncertainty and access limits. Keep private materials local unless permission is explicit.
- Treat the Lanwan first packet, map and freeze inventory as immutable fixtures. Never regenerate the inventory to make a failing check pass. Recover the original bytes from a trusted copy. Work from the declared parent and put additions and proposed corrections in separate records.
- Keep the example small enough to audit by hand. Its file formats, coordinate conventions and values are local choices. Defer final standards, licensing, governance and engine decisions. Do not publish, deploy, push or incur charges without authorization.

## Before handing off

Run `python -m unittest discover -s tests -v` at the repository root. Read the affected workflow as a newcomer, check the meaning of any changed claims and review the diff, including new files. Arithmetic checks alone cannot establish historical truth, survey quality or approval. Update [status](docs/status.md) with observed results, limitations and the next useful step. Make the handoff usable without chat history or access to the original attachment.
