# Vision and roadmap

Imagine giving an AI a world name today and handing the work to another author years later. The new author can walk through the evidence, recover the same coastline and towns, challenge a distance estimate, and add a missing riverbed without relocating a settlement. Eventually a person should be able to take that journey on foot in the world itself.

The durable product is a method and a growing body of geography that survives changes of tools and collaborators. Users bring their own AI. WorldCompiler defines the work, its evidence and its acceptance tests. The assistant can replace a technique as its capabilities improve. Keep the [boundary between shared infrastructure and specialist work](product.md) explicit. The [constitution](constitution.md) sets priorities. [Project status](status.md) records what has actually been tested.

The [product direction](product.md) combines a local workbench driven by the owner's AI with a later, optional public discovery service. The founder merged project records and the browser interface into one delivery. The original format comparison remains a research question.

## Sequence of work

The stages below describe intent. Each later stage needs evidence from the preceding work. A stage does not imply a release, deadline or implementation commitment.

| Stage | Work | Evidence needed to advance |
| --- | --- | --- |
| 1 · Establish the method | Document the decisions, write an executable field guide and define the minimum geographic handoff. Exercise them on Lanwan. | A fresh reader restores the frozen geography, reproduces the route and depth, fills a gap, protects the disputed coordinate and asks for exactly the missing material. |
| 2 + 3 · Local project and workbench | Combine machine-readable project records and a local web interface. Try an original second case. Track research, requests, tasks and live activity. Show a sourced world setting, then a working map with task markers. Keep personal ideas separate. | Create a world by name, supply material and distinguish receipt from review. Trace a setting detail to its sources, notice when new evidence calls for review and reopen a map point and its task after restart. No public service required. |
| 4 · Validate collaboration | Have another model take over a local copy using only the records and guides. Repeat one method on a second fixture with different units or missing data. Exercise independent contributions, review, conflict resolution, release and restoration. Test changing periods, adjoining terrain and uneven accuracy. | Show which previous decisions and tests were reused, where the method needed outside explanation and how incompatible inputs were handled. Reconcile competing proposals against a preserved baseline without exposing private assets. |
| 5 · Optional world index | Offer opt-in discovery, multilingual search, scope and version matching, public manifests and a contribution entry point. | Discover and review an existing project, distinguish forks from recognized baselines and keep local projects usable when the index is offline. |
| Reuse across worlds | Start with the [local reuse guide](reuse.md). Collect methods that survive independent replay. Compare existing standards, readers, data and algorithms. Prototype adapters only for demonstrated loss. | Round-trip identity, datums, uncertainty, partial surfaces, evidence and change history across tools. Document tradeoffs, attribution, permissions and remaining loss. |
| Longer horizon · Explore and simulate | Refine regions where needed for continuous travel. Evaluate terrain, hydrology, ecology, settlements and rendering through replaceable external workflows chosen by the world builder. Explore first-person travel, VR, autonomous inhabitants and evolving civilizations. | Independent readers agree on positions, gradients, water and access. Local edits and simulated histories remain traceable to their starting geography and time. |

## How reusable work accumulates

- **Now, locally.** Include a small replayable example with each important new technique. Capture decisions where the next assistant already looks. Compare an inherited result with the minimum new work needed. A valid outcome can be that the available data cannot support a calculation.
- **During collaboration trials.** Have a fresh assistant repeat a method on a different case without private inputs or the previous chat. Try another implementation when available. Compare errors, lost information, manual steps and the assumptions that had to change. Revise the guidance when results drift.
- **After independent reuse.** Consider an optional, searchable catalog of contributed methods, checks, adapters and separately authorized data. Index by task, inputs, outputs, applicability, version, attribution, permissions, test case and known failure. Keep links to maintained upstream projects where possible. Record what was actually tested. A catalog entry carries no approval of a map or authority to publish its inputs.
- **When models improve.** Repeat the same cases with the new assistant. Retain the original evidence and compare candidate outcomes before changing any reviewed baseline. Count avoided duplicate work and reproducible decisions alongside accuracy and remaining unknowns.

## What to validate before scaling up

The long-term collection is a library of fictional geography. Future tools should be able to regenerate views from preserved observations, relationships, constraints and derivations. The local project already keeps its records in a readable manifest. Keep raw material and permissions alongside the records where authorized. Preserve the original bytes. Use Markdown for guidance, decisions and handoff.

1. **Prove the same method on different evidence.** Try one map-rich region, one text-only journey and one sequence of visual observations. Use authorized inputs or fictional fixtures. Compare independent reconstructions of scale, route, uncertainty, edition and era. Apply the [stopping rules](mapping-guide.md) before refining a small site.
2. **Test corrections and changes through time.** Keep a place's identity stable through changes of name or state. Compare alternative interpretations, then prototype explicit parent versions, supersession and event-based snapshots. Verify that the earlier state remains recoverable and dependent conclusions can be recomputed. Today's labels on relations are a first comparison tool.
3. **Measure the limits of the local store.** Benchmark startup, large evidence inventories, parallel updates and offline queries. Compare SQLite or GeoPackage against the current manifest when the workload justifies migration. Test round trips for vector features, elevation, water, climate and other surfaces, including local units, unknowns and rights. Choose an interchange format per layer after measuring loss.
4. **Derive geography in stages.** Test candidate layouts against observations held back from the fit. Prioritize the major regions, coasts, relief, drainage, settlements and connections. Respect documented exceptions to ordinary physics. Recompute targeted details only when they change a decision. Record source accuracy, numerical precision and display resolution separately.
5. **Scale collaboration from demonstrated needs.** Partition work by region, period or evidence family, with an independent review pass. Track provenance and dependencies before experimenting with task assignment or remote coordination. The number of agents should follow the independent work available.

## Decisions to leave open

Choose storage, coordinate transformations, tile boundaries, precision policies, APIs, algorithms and validation tolerances from demonstrated needs. Use local frames and explicit uncertainty in the meantime. Test the contribution process before assigning final review authority. Publication, licensing and access arrangements require separate decisions. No example grants permission to redistribute material from another world.
