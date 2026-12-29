# Project status · Local workbench

## Maintainer handoff

Continue from the existing checkout. See the [update notes](../CHANGELOG.md) for the changes since `16f1877`. Check `git status -sb` and `git log --oneline origin/main..HEAD` for unpublished commits. Follow [AGENTS.md](../AGENTS.md) before editing. A fresh clone only contains changes already pushed. The private world directories remain separate from the code.

All nine README prompts now work as text without a name substitution. The [AI setup guide](agent-api.md) assigns local preparation to the assistant. The [mapping guide](mapping-guide.md) distinguishes a local workspace from the shared map it builds on and preserves a choice to work independently. These are instructions for the owner's AI. The workbench remains in Simplified Chinese and has no automatic remote matching or synchronization. The [roadmap](roadmap.md) leaves a website and public index undecided.

## Public discovery and participation

The repository has a bilingual description, nine topics and [Discussions](https://github.com/blessyou617/WorldCompiler/discussions) enabled. The nine homepage editions invite people to share a place they care about. The [contribution guide](../CONTRIBUTING.md) covers joining a world, sharing a method or improving the workbench. The Ideas category accepts a single free-form response. No starter issues or example worlds were published in this change.

Anonymous GitHub repository searches returned WorldCompiler for `topic:worldbuilding topic:cartography topic:ai-agents`, `"fictional worlds" map AI in:description` and `小说 地图 考据 AI in:description`. These are observations from one search session. Rankings can change and assistants choose their own search strategies. The [mapping guide](mapping-guide.md) describes an optional `worldcompiler-world` topic for independently published maps. No cross-repository match or shared map has been verified.

The Ideas, Show and tell and Q&A pages were accessible without sign-in. Posting requires a GitHub account. The homepage link checks, 91 Python tests and 9 Node 22 tests passed. Next, check whether a reader can find a compatible, independently shared map by an alternate name and continue its work with proper credit.

## Repository homepage and world tour

Edit the standalone `docs/README.<language>.md` files, then run `python docs/build_readme.py` at the repository root. The generated [homepage](../README.md) contains all nine editions. The language links target anchors inside a group of native disclosure panels. Browsers with grouped disclosure support close the previous edition. Readers can also click a language heading directly. Earlier links to the standalone editions still work.

Each edition pairs its prompt with a localized [eight-stop tour](artwork.md). Both animated formats have 208 frames at 1240 × 534 and loop every 12.8 seconds. Chrome requested all nine images even with panels closed. WebP reduces the combined transfer from 24.17 MB of GIFs to 6.25 MB. Reduced motion selects nine still JPEGs instead.

GitHub's Markdown rendering API retained the nine panels and 72 same-page links. In a local preview of that output, Chrome switched between all pairs of languages without leaving the page. Tests covered 320 and 920 pixel containers, direct links, manual disclosure and reduced motion. Chrome also opened all nine languages and the Simplified Chinese deep link on the published repository homepage at 390 and 1440 pixels.

Fragment navigation in other browsers remains untested. Redistribution terms for the first six illustrations remain unverified. See the [credits and limitations](artwork.md).

## Improvements proposed by world builders

[Decision 13](constitution.md) adds a [feedback procedure](mapping-guide.md) for the owner's AI. In an offline exercise, a fresh instance of the same model kept a village bell schedule local and found the existing rule for silence in a journal. It proposed an issue for an unresolved ambiguity in event order, avoided a duplicate conversion fix and chose a small tested pull request when the duplicate was removed from the scenario.

No reporting service, new required fields or public submissions were added. Next, test an independent review of a proposal that simplifies an existing instruction. Check whether another world benefits without extra setup.

## Scenes and the urge to explore

The [scene guide](scene-guide.md) and [workbench](workbench.md) preserve memories, source accounts and design ideas separately. Scenes can link to both ends of a view. Terrain, obstructions, weather and light have separate checks and citations. The [handoff](agent-api.md) points to current versions and those needing review. A new source can change the interpretation without changing a linked record. Look for new evidence even when no review is flagged.

- A fresh instance of the same model received the fictional [Saffron Yard packet](../examples/scenes/packet.md) without the answer key. It reproduced the six [geometric results](../examples/scenes/review.md), kept the missing height unknown, retained a sound memory without a view and left the earthwork unadopted. The [interactive section](../examples/scenes/profile.html) reproduced all six in Edge. Changing the evening at the fork changed the field notes while leaving the geometry fixed.
- In temporary projects, headless Edge exercised adding a memory, revising it with multiple citations, selecting and removing the evidence for a specific check, opening related places and starting a scene from an idea. A revised source triggered a review flag and removed the preview from the overview. Checked the main page and constrained layouts at 1120, 360 and 320 CSS pixels.
- The workbench records contributor assessments. It cannot simulate a landscape or establish why a person changed course. The example assumes straight rays in a surveyed vertical section. No player study has been run.

A second independent assistant used the guide, the packet and a hypothetical wall at 45 m. It found the upper ray 0.15 m below the proposed wall top and kept both original field accounts under R1. Its wording about recognition was stronger than the record. The writer did not identify what supported the colour in the account. Their knowledge of the kiln is unknown. The [API example](agent-api.md) also ran in an isolated project with separate survey and field book citations.

**Next scene trial.** Use a short approach with several measured positions. Hold back an intermediate observation and check whether a predicted first glimpse survives a change in eye height. Once an explorable prototype exists, test the fork with first-time walkers as described in the review.

## Local recovery and independent review

The [recovery guide](workbench.md) now includes an offline attachment check. Temporary projects exercised missing and changed originals, missing historical covers, malformed records and recovery after an empty files directory was omitted. The read-only [handoff](agent-api.md) distinguishes a repeat receipt after the last report from a new pending source. The browser now offers a choice if a requested project is missing. Node tests cover remembered IDs, retry, explicit selection and the port used in the assistant prompt.

In temporary browser projects, a missing bookmark stayed recoverable through retry or explicit selection. The AI handoff text contained the active port and project ID. A reused attachment remained visible beside a later reply. Starting from an empty world, the browser saved and analyzed a note, cited it for two places and linked them with a two-hour journey. After reload the journey still linked to the original locator. Rendering of the localized pages on GitHub remains unchecked.

The [Inkroof packet](../examples/transfer/packet.md) and separate [review](../examples/transfer/check.md) exercise a disputed height. A fresh instance of the same model used the packet and general guides without the answer key. It recovered the adopted version, located the dependent bulletin, reproduced the switch between adjacent ramps, left the unscaled run unknown and respected the closed request. Offline relation checks now trim outer whitespace as the writer does. Python callers can no longer mutate previous setting or map snapshots by changing a returned entry.

## GitHub tool discovery trial

[Tool sharing](tool-sharing.md) is an opt-in procedure for the owner's AI. A synthetic [example file](../examples/tool-sharing/worldcompiler-tool.json) lives under `examples/` so this checkout does not declare itself a specialist tool. The license field is deliberately unresolved. No workbench integration, background search or central registry was added.

- On 2026-12-28 UTC, read-only GitHub repository searches for the proposed topic and the README filename returned zero public results including forks. These were the two queries in the guide. Empty results cannot establish uniqueness or reserve a label.
- A fresh same-model assistant followed the guide with hypothetical results. It recognized that an endpoint-only tool met a different need, proposed checking an existing PR before another patch and respected a local-only request. The [offline checks](../tests/test_tool_sharing.py) cover search links, the example marker and the difference between in-world centimetres and uncalibrated pixels.
- No repository, topic, fork, release or PR was published. The next useful trial requires an independently hosted, authorized example. Give another assistant the operation alone, check which repository and commit it discovers, and compare its result with the synthetic cases. Verify the scope of any permission before an external contribution.

## Method and reuse review

All nine README prompts lead to [AGENTS.md](../AGENTS.md). Follow the [mapping guide](mapping-guide.md) for field work and the [reuse guide](reuse.md) before producing a layer or choosing a new tool. The [product review criteria](product.md) apply to future development.

| Area reviewed | Decision and evidence |
| --- | --- |
| Project storage, browser, API and client | Keep the shared inventory, owner decisions, revision checks and handoff. The brief handoff omits completed tasks. Read the full manifest and events before repeating a search or calculation. |
| Places, relations, setting and map overview | Keep source links, change detection, scoped consistency checks and task markers. They support review. They cannot solve layouts, establish truth or recover editable geometry from a preview. |
| Specialist production | Leave extraction, conversion, optimization, terrain and simulation to the owner's AI and replaceable tools. The reuse guide lists upstream candidates. No external GIS package was installed or tested in this review. No dependency or project format changed. |
| Fresh-reader exercise | A separate instance of the same model used the guides without the previous chat. It distinguished in-world units from paper measurements, preserved an accepted coast and withheld depth and speed. Its review exposed two ambiguities. The entry points now check for a dry run before setup and distinguish a missing project on takeover from a new build. |
| Local replay | The [client test](../tests/test_agent.py) posts the guide's synthetic task in temporary storage. After completion and a later report, another client recovers the task and its result from history. Its points yield a 10 m path and 6 m span. The technical record leaves evidence and coverage unchanged. This tests retrieval and arithmetic. The account identity, accuracy of a real map and transfer between different models remain untested. |

**Next method trial.** Give a different model a local copy with changed units, an uncalibrated image and an earlier method decision. Check whether it finds the decision, reuses only compatible parts and identifies a missing input without prompting the owner twice. Preserve the baseline. Use a synthetic case unless the owner explicitly grants access.

## Merged phases 2 and 3

The [local workbench](workbench.md) is usable on this machine and from a fresh checkout. The [product direction](product.md) keeps public discovery separate. The browser and the owner's AI use the same [local API](agent-api.md). Default projects live in the ignored `worlds/` directory. Each contains a readable `world.json` and a separate folder for private attachments.

The second original case, [Mist Isles](../samples/mist.json), exercises a disputed reef direction and a tide-dependent route. Its seven notes, eleven claims, eight tasks and four coverage entries are a research example. Two requests remain open. It has no surveyed terrain. Its cover is an [illustration](artwork.md).

| Check | Result |
| --- | --- |
| Browser | Created a separate world with a Chinese name alone. Uploaded the included JSON fixture and saw receipt, pending analysis and persistence after reload. Checked desktop and narrow layouts, dispute filtering, claim-to-source navigation and draft protection. |
| Navigation and replies | Checked the four primary tabs, library subpages, browser Back and layouts at 360, 390, 842 and 1120 pixels. In an isolated project, switching input modes retained note text and a selected file. A submitted reply appeared on the task, and a file showed a receipt and pending analysis. |
| Cover selection | In an isolated project with an unfamiliar name, the page switched from a local landscape to a recommendation using an existing attachment. Checked its title, origin, reason, manual override, reload, restoration of automatic mode and invalidation after a brief change. Uploaded a custom image separately and verified it after reload. The documented recommendation example reused each of two projects' own attachments without increasing source counts. |
| AI and owner | A separate same-model agent inspected the attachment through the local API. It recognized the mismatch between two fictional worlds, logged analysis, asked for relevant material and reported waiting. A browser reply added a note and moved the request to in progress. The new note remained unanalyzed. |
| Persistence | Confirmed identical project IDs and counts after server restart. Automated checks restore file bytes, distinguish same-name worlds, reuse duplicate uploads, reject stale updates, protect completed requests, and check local request restrictions. |
| Setting and ideas | In an isolated browser project, expanded a disputed setting detail and opened a cited source. Tests enforce same-world analyzed citations, stale notices after evidence changes, and separation of optional ideas from tasks, sources and evidence. The overview links to the open request count. Older requests retain their original classification until explicitly moved. |
| Map and project isolation | Exercised the JavaScript view and edit functions against a temporary HTTP server with two identically named projects and a test grid. Checked switching to a selected map, serving the original bytes, adding, editing and removing a point, status changes via its linked task, rejection of stale edits and unchanged records in the other project. No named example in a product request requires changing a local world. |
| First visit | From a fresh archive, a separate agent followed the sample investigation through the local API and checked persistence after restarting on another port. In an isolated browser session, opened both disputed directions, followed a citation, deferred one request, replied to the other and recovered the in-progress item with **查看全部请求**. Windows launcher checks used a stand-in script and covered interpreter discovery, version checks and error exits. |
| Browser map and ideas | Created a world by name, checked the project-specific AI instructions, uploaded a synthetic grid, selected it and clicked the center to add a linked work point. Its position was stable within one pixel at widths of 1280 and 360 pixels. Changed the linked task from the point, reloaded and checked the new state. Adding and editing an idea left the research counts unchanged. |
| Local takeover | A separate same-model agent restored a fictional world to another data root, checked attachment bytes and ID, then updated a cited setting after a partial reply. Independently ran the documented inventory against a temporary server and verified separate open and in-progress counts. |
| Comparisons and geography | In isolated browser projects, followed a question link, opened a source, returned to the options, edited a draft and confirmed that submission created a pending reply. Checked the geographic list at 1280 and 360 pixels, followed a claim to its source, saved attribution and added a relationship. Filtering to the later period excluded the earlier directional conflict. |
| Transfer between processes | Two independent clients used a local backup with a different data root and port. IDs, three attachments, six claims, two places, six relationships and two review groups survived. The second client reviewed a reply and updated the setting. This exercise did not test separate remote accounts, devices or different models. |
| Boundaries | No embedded model, unattended search, remote sharing, public registry, approval authority or terrain generator. A local AI needs access to the same computer and must explicitly report its work. The local server assumes a trusted machine and a single process per data directory. |

Run `python -m unittest discover -s tests -v` at the repository root. All 89 tests passed on Python 3.13.5, including [scene history](../tests/test_scenes.py), [agent handoff](../tests/test_agent.py), [geography](../tests/test_geography.py), [consistency checks](../tests/test_geo_checks.py) and [localized entry points](../tests/test_readmes.py). On Node 22.17.0, `node --test tests/test_views.mjs` passed nine checks. The full `node --test tests/*.mjs` run passed 64 checks including those nine, [scene interactions](../tests/test_scenes.mjs), [comparisons](../tests/test_choices.mjs) and [place and relationship forms](../tests/test_geography.mjs). Running the workbench needs only Python and a browser.

The local fallback recognizes a small set of landscape terms and has two illustrations. Project-specific selection depends on a separate AI following the [mapping guide](mapping-guide.md). The service checks file headers, dimensions and revisions. Human review is still needed for the visual match, origin and permitted use.

The next useful test is an independent takeover by a different model from a private local copy. Check how it handles similar editions, cover provenance, conflicting evidence, missing originals and a correction that affects neighboring features. Keep the original baseline recoverable. The launcher and browser checks above ran on Windows. Verify the terminal instructions on macOS and Linux in a future trial. See the [roadmap](roadmap.md) for later phases.

## Phase 1 · Starting point

The workspace was empty, with no Git history, local development rules, existing priorities or implementation to reconcile. There was no site, demo, terrain module, map format, example or test suite to migrate. The founder's realignment brief supplied the [twelve decisions](constitution.md) and the two fictional evidence packets. Its references to earlier software do not establish that any existed here.

The [mapping guide](mapping-guide.md), [minimum agreement](base-map.md) and [Lanwan rehearsal](../examples/lanwan/README.md) are ready for local use. The first-pass inventory and data have a dedicated local Git snapshot. The [roadmap](roadmap.md) describes future work.

## Phase 1 · Lanwan handoff

The first pass indexed and reviewed the supplied material before recording the map. We calculated a file inventory before introducing the second packet. A separate instance of the same model, without the original conversation or founder attachment, reconstructed the baseline from repository files and wrote the [takeover review](../examples/lanwan/handoff/review.md) and two pending changes. This is a **same-model rehearsal**. The first map's approval is a premise of the exercise.

| Check | Observed result | Limit |
| --- | --- | --- |
| Sources | Five first-pass records and thirteen claims. The log and its retelling supply one independent journey account. | No external research, source images or verifiable real-world analogues in this closed exercise. |
| Geometry | Two 5 km legs give 10 km along the route. Endpoints are 6 km apart. Two hours without stops imply 5 km/h. The reserved direction agrees. | Planar test route. No independent speed, gradient or accuracy check. |
| Water | West is land at +3 m. Middle depth is 5 m. Eastern depth remains unknown in v1. The [addition](../examples/lanwan/handoff/addition.json) yields 3 m for the matched sample. | Assumes the same elevation datum. No measured section coordinates, width, spacing or continuous terrain. |
| Dispute | Songdu stays at (6000, 0) m. The [revision](../examples/lanwan/handoff/revision.json) tests a 500 m eastward shift separately. Holding the turn and duration fixed gives about 10.315 km and 5.158 km/h. | Missing figure page. Recheck the extent and both eastern relations if the correction is substantiated. No change has been adopted. |
| Preservation | All three files still match the pre-handoff SHA-256 inventory. An export of the first local commit recovered them and the inventory byte for byte. | Integrity against a known snapshot alone does not establish approval. |

See the [review](../examples/lanwan/handoff/review.md) for the human-readable replay, scope of inheritance and exact missing-page request. In a separate check, we changed six inputs one at a time in memory. The tests caught a false zero depth, a mismatched instant, a coordinate edit inside the addition, an unauthorized approval, a stale speed and a retelling counted independently. The files on disk stayed unchanged.

## Still open

The correction awaits its accompanying figure with edition and coordinate context. The sounding can be reviewed independently. Neither the absent page nor a review decision is needed to replay the exercise.

No cross-model trial, real community approval, adjacent terrain, flow direction, continuous elevation, first-person exploration or engine integration has been tested. No final storage standard, governance model or license has been selected.
