# How WorldCompiler helps people build worlds

Someone remembers a place from a game, anime, comic or novel and sends the project link to their AI. One request should be enough. The assistant confirms the world, prepares the local environment and returns a working link with a first geographic question worth answering. The owner can supply a name alone. Follow the [founder decisions](constitution.md).

The immediate product is reliable base map data that future assistants, renderers and games can use. Keep evidence, measurement limits and decisions readable as tools change. When builders share a goal, their AIs should [find compatible work](mapping-guide.md) and contribute toward the same map by default. Independent creation remains available. The local workbench works without a website.

## Teach the method first

WorldCompiler should gain from a more capable assistant without needing a new implementation for every technique it learns. Give the assistant clear outcomes, evidence requirements, interfaces, examples and ways to check its work. Let it choose the means within the owner's scope. Judge an improvement by whether a fresh reader can reuse the result, change the method and explain any difference. This applies [decisions 01 and 02](constitution.md) across the project.

| Responsibility | What belongs here | Example |
| --- | --- | --- |
| Shared method | Model-independent prompts, geographic meaning, acceptance criteria and handoff | Explain what makes two soundings comparable. |
| Local infrastructure | Tools for the owner and any assistant to read, contribute, recover and review work | Source storage, revision checks, the workbench and its API. |
| Focused validation | Small, repeatable checks of well-defined rules with explicit limits | Flag incompatible distance ranges within a matching scope. A reviewer evaluates the evidence. |
| World production | The owner's AI chooses existing software, combines methods or fills a specific gap in the working project | Fit a coastline, simulate a catchment, edit vectors or prepare terrain for a renderer. |

**When reviewing a proposed feature**, identify the concrete failure and a small example that exposes it. First try improving the instructions, example or data agreement. If a recurring failure is mechanical, consider a shared check. If two tools lose meaning in transit, test a narrow adapter. Keep specialist production optional and independently replaceable. Require an example, a recovery path and a stated limitation before adding a core dependency. Preserve offline use.

For proposals from [world builders](mapping-guide.md), weigh the benefit against the extra reading, required inputs, interface complexity and maintenance every project would inherit. Prefer clarifying, combining or removing existing rules. When only a few projects need a capability, keep it optional. A useful proposal can also end with an explanation of how to use an existing feature.

A method can be useful in a second world even when none of the first world's assets can travel. Follow the [reuse guide](reuse.md) to separate transferable instructions and tests from project-specific inputs, outputs and permissions.

Tools can travel independently of the worlds that prompted them. Use [GitHub tool discovery](tool-sharing.md) to find peers, compare implementations and contribute improvements upstream where they fit. A reusable tool can live in its own author's repository. The owner controls what is shared. This path does not require publishing a world or adding a dependency to the workbench.

## One project, two readers

Start from a name or a brief. Make a local working project available immediately. The owner and their AI should see the same inventory, open questions, evidence, activity and decisions. Give an incoming AI a stable world identifier and a readable manifest to find the relevant records without opening large assets. A project name alone does not establish identity, continuity or community recognition.

The browser should let someone answer four questions quickly.

1. **What do we have?** Show the source, version, provenance and access limits. Distinguish receipt, analysis, evidence checks and map adoption. A check mark after upload confirms receipt only. Track duplicate bytes separately from retellings of a common source.
2. **What do we need?** Show precise requests with attempts, impact and work that can continue. Let the owner supply a file, link or note, defer, or say it is unavailable. Remember that response. Suppress repeated requests and let people make unsolicited contributions.
3. **What is happening?** Record actual actions and outcomes with times. Report completed tasks out of known tasks and reviewed records out of available records. Never extrapolate a percentage of an undiscovered world. Distinguish activity, waiting, errors and idle time. An interrupted AI must not look permanently active.
4. **Where can I help?** Keep a coverage report alongside a task list. A missing source, a source awaiting analysis, an unresolved geographic conflict and an independent check call for different work. Record dependencies, useful evidence and completion criteria. Preserve the parent and separate additions from proposed revisions.

The overview should introduce the world through its sources. During research, lead with **世界设定**, a synthesis of analyzed material with links back to the records. Until the owner's AI supplies it, show clearly labeled **资料摘录** when available or explain how to start. Make uncertainty visible and flag the synthesis for review when its basis changes.

Once someone selects an uploaded working map, lead with **地图概览**. Mark locations where work matters, link them to the relevant tasks and keep the setting accessible. The saved records determine this transition across all worlds. A name, a cover recommendation or an image arriving in the library cannot start map design by itself.

Keep the overview focused on the work produced. Show a count and a link to open requests alongside progress. Keep the wording, priorities and replies in **任务**. Preserve the original records and full history when displaying older projects. Classify new contributions by their purpose. Avoid guessing from wording or automatically moving existing records.

The library has a separate **个人创想** space for experiences people would enjoy, design ideas and optional prompts. People can contribute whenever they like. Leave these entries out of the four source families, geographic claims, requests and progress counts. Research continues without a reply.

Give each project a recognizable cover. Let the owner's AI select an image appropriate to the region, edition and creative brief, and make the origin and reason inspectable. Preserve a manual choice and provide local scenery while the setting remains uncertain. A cover and a map source serve different purposes. Keep decoration outside the evidence counts.

As geography becomes available, provide regional views of evidence, inference, simulation, original design, unknowns and disputes. Show adoption independently. For layered settings keep uncertain alignments open and represent conditional access separately from physical distance. Never invent a map to populate an empty screen.

## Let places invite exploration

The aim is for a person to notice something in the world and choose where to go. Preserve moments worth remembering alongside the geography. A strip of reflected light, a sudden silence or the scale of a cliff may matter as much as a destination. Leave room to linger or take a different path. A marker for unfinished work belongs to the editor. It should never be required to explain a player's next step.

**场景与氛围** keeps personal memories, sourced accounts and design proposals distinct. Let a person record a feeling before a location is known. As the geography develops, connect viewpoints and landmarks to places and evidence. A sourced scene can appear on the overview with its citations. Keep personal memories and design drafts in the library. Follow the [scene guide](scene-guide.md) to test conditions, preserve uncertainty and evaluate whether people actually notice or follow a cue.

## Local first, public index undecided

The merged local stage includes the data contract, owner interface and a way for a local AI to update progress. It must work offline without an account, hosted model, central database or key. A local link is for the same machine. Closing a tab should not destroy a project. Reading local records must not require running the UI. Private files stay out of version control.

Later, let owners opt into sharing selected records. Keep asset access, metadata visibility and permission to reuse separate. A shared manifest can identify the edition, analyzed extent and claim references without distributing private files. A received copy can still be reviewed locally. Never assume permission from a public URL or upload raw materials by default.

If an index becomes useful, consider multilingual names, aliases, scope, continuity, project type, version, contributor credits, provenance, review history and a manifest location. Separate a recognized shared baseline, a research project, a personal fork and a world inspired by another. Popularity and creation date do not decide recognition. A directory could point to existing projects without hosting their assets.

Publication, identity, authorization, approval and recovery rules need a separate collaboration trial. No public discovery, synchronization or submission service belongs in the local release.
