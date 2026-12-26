# Vision and roadmap

Imagine giving an AI a world name today and handing the work to another author years later. The new author can walk through the evidence, recover the same coastline and towns, challenge a distance estimate, and add a missing riverbed without relocating a settlement. Eventually a person should be able to take that journey on foot in the world itself.

The durable product is a method and a growing body of geography that survives changes of tools and collaborators. Users bring their own AI. WorldCompiler supplies guidance, conventions, reusable map results and, over time, interfaces for tools and contributions. The [constitution](constitution.md) sets priorities. [Project status](status.md) records what has actually been tested.

## Sequence of work

The stages below describe intent. Each later stage needs evidence from the preceding work. A stage does not imply a release, deadline or implementation commitment.

| Stage | Work | Evidence needed to advance |
| --- | --- | --- |
| 1 · Establish the method | Document the decisions, write an executable field guide and define the minimum geographic handoff. Exercise them on Lanwan. | A fresh reader restores the frozen geography, reproduces the route and depth, fills a gap, protects the disputed coordinate and asks for exactly the missing material. |
| 2 · Challenge the method | Use a second, materially different original example or authorized user material. Have a different model work from the repository alone. | Record where it fails or needs outside explanation. Test harder questions such as changing periods, independent scale clues, uneven resolution, adjoining terrain or disputed inheritance. Revise the method against observed failures. |
| 3 · Choose representations and tools | Compare existing standards, readers, reusable data and community algorithms against the examples. Prototype adapters only where the evidence warrants them. | Round-trip identity, datums, uncertainty, partial surfaces, evidence and change history across tools. Document tradeoffs, attribution, permissions and remaining loss. |
| 4 · Validate collaboration | Exercise independent contributions, review, conflict resolution, release and restoration against a shared map. Test suitable open-source components and a public entry point that starts with a world name. | Newcomers can find the accepted version, submit additions or corrections and verify what changed. Maintainers can recover an earlier version with its provenance and dependencies. |
| Longer horizon · Explore and simulate | Refine regions where needed for continuous travel. Connect terrain, hydrology, ecology, settlements and engine adapters. Explore first-person travel, VR, autonomous inhabitants and evolving civilizations. | Independent readers agree on positions, gradients, water and access. Local edits and simulated histories remain traceable to their starting geography and time. |

## Decisions to leave open

Choose storage, coordinate transformations, tile boundaries, precision policies, APIs, algorithms and validation tolerances from demonstrated needs. Use local frames and explicit uncertainty in the meantime. Test the contribution process before assigning final review authority. Publication, licensing and access arrangements require separate decisions. No example grants permission to redistribute material from another world.
