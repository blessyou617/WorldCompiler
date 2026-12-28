# How to build or inherit a base map

Start with whatever the user gives you. Handle research, evidence organization and routine technical choices yourself. Leave a map another AI can recover, check and extend using only your handoff.

The [constitution](constitution.md) sets the principles. The [base map agreement](base-map.md) describes what to deliver. See [Lanwan](../examples/lanwan/README.md) for a small rehearsal.

To involve the owner during research, open or create the project in the [local workbench](workbench.md) and return the project link. Its [AI interface](agent-api.md) records actual source receipts, analysis, evidence, requests and activity. Keep the geographic handoff separate from the research inventory.

## A. Identify the world and review prior work

| Starting point | First actions |
| --- | --- |
| A world name alone | Look up original names, translations, aliases, namesakes, works, editions, periods and existing projects. Record the most plausible identity and time range with reasons. Ask one short clarification only if a consequential ambiguity would cause extensive rework. |
| An existing map | Preserve the supplied version. Recover its world, era, parent version, approval record, coordinate frame, evidence and unresolved issues. Work on a separate copy. Check whether a newer shared version or competing interpretation exists. |

For either start, search for the recognized community map and its history, other maps, source catalogs, open issues and pending proposals. Record where, when, in which languages and under which names you searched. Distinguish **not found in this search**, **inaccessible** and **confirmed absent within a stated scope**. Record the basis for any claim of absence. Public availability alone establishes neither approval nor permission to reuse.

Review each candidate by region or layer. Check origin and contributors, version and period, permitted uses, area covered, coordinates and units, terrain and water depth semantics, spatial consistency, links to evidence, known errors and downstream dependencies. Reuse previous checks only after confirming their scope and evidence still apply.

**Review template** — repeat one row per check, including checks you could not perform.

| Candidate, version and scope | Check | Result | Reason and evidence | Action or open question |
| --- | --- | --- | --- | --- |
| [map, layer or region] | [one check] | pass / question / fail / unchecked | [reference or limit] | [next step] |

Write an inheritance plan. Reference trusted areas directly, credit their creators and identify gaps to fill. Preserve disputed values in the baseline and open specific checks. Exclude unusable inputs from new deductions and explain why. Start a new map only where no reliable baseline exists.

### Choose a cover for the local workbench

On creation or takeover, check the brief and saved cover. Keep the owner's manual choice. In automatic mode, retain a suitable recommendation or use the [agent API](agent-api.md) to suggest one.

1. Identify the intended work, region, edition and period. Distinguish a recreation from an original world inspired by another setting. A passing reference in the brief can be misleading.
2. Prefer an image already in this project that the owner may use. Inspect the picture and its provenance. A recognizable landmark can identify a city, a region map can distinguish neighboring settings, and a panorama can convey the character of an original landscape. Check that the defining feature remains legible in a wide crop.
3. If needed, look for an existing, authorized image online within the owner's scope. Prefer a traceable work or region page and an identifiable edition. Preserve credits. A generated approximation cannot establish the appearance of a known place. Keep the bytes local. Never send private names, briefs or attachments to an external service without permission. Save a short title, traceable origin and reason for the match. Cover selection adds no geographic evidence.
4. If identity, permission or the image is uncertain, leave the local fallback in place and continue research. Revisit the choice when the scope changes or suitable material arrives.

## B. Build the evidence library before designing geography

Search broadly in the original language and common translations, including historical place names. Check each source family separately.

| Family | What to inspect |
| --- | --- |
| Primary material | Original descriptions, setting notes, survey records, maps and edition changes |
| Community research | Analyses, corrections, citations and dependence on earlier work |
| Images and video | Viewpoint, direction, relative size, visibility, cuts and distortions |
| Real-world references | Geography, architecture and cultural practices, with reasons the analogy applies |

Index research material from the owner through this same process whenever it arrives. Keep private material local unless sharing is authorized. Mark inaccessible or unverified items explicitly. Use model recollections as search leads only.

The owner's original brief establishes intent and scope. Keep creative preferences and optional questions about the desired experience in **资料库 → 个人创想** using the [agent API](agent-api.md). Continue research without prompting for a reply or marking the project as waiting. Never cite an idea as geographic evidence.

For example, “I want to walk along the shore” is a personal idea. A coastal path shown on a first-edition map warrants a separate source record and an observation with a precise locator. If two editions disagree and the intended edition cannot be determined independently, ask for clarification only when the choice would materially affect the work.

**Evidence template** — keep sources and individual claims separate. Link each retelling back through its citation chain. Count independent origins for each claim, even when many links repeat it.

| Record | Fields to capture |
| --- | --- |
| Source | ID, title, author or contributor, family, language, edition, date, access or location, permitted use, upstream source IDs |
| Claim | ID, source ID, chapter, page, timecode or map detail, subject, period, one statement or observation in original units, uncertainties, conflicting claim IDs |

When a choice of edition or period would change the map and the brief leaves it unresolved, show the alternatives, sources and consequences in the owner's language. Use a [workbench comparison](agent-api.md) and send the direct question link. Keep unresolved evidence visible even if the owner chooses a scope.

If you cannot obtain essential material, combine related gaps into one short request. Keep working elsewhere. Leave affected results, including global scale if necessary, unknown or explicitly provisional.

**Missing-material request**

> Could you share [specific page, frame or record] from [edition]? I checked [places tried] and found [access gap]. It would resolve [map decision]. Without it I can still [unaffected work] and will leave [uncertain item] open.

**Before design**, write a coverage report with one row per family. Include actual scope checked, gaps, major contradictions, unresolved claims and the impact on the map. State which regions or decisions can proceed and which must wait. Base that judgment on the consequences of missing evidence. Avoid fixed source counts and claims of exhaustive coverage.

### Summarize the world for the owner

Review the entire research inventory, including conflicting claims, pending material and access limits. Read the underlying sources you can inspect and record your analyses. A brief or a preference alone cannot establish geography. If nothing supports a summary yet, leave the overview to show available excerpts or instructions for getting started.

Use the [agent API](agent-api.md) to write **世界设定**. Explain the period, important places and relationships in plain language. Cite the analyzed sources supporting the summary and each specific observation. Identify inferences, disagreements and unknowns. When the summary needs review, inspect changes across the library and revise the text and citations together.

## C. Turn claims into spatial constraints

Use the [local place and relation actions](agent-api.md) even when there is no map. Identify the same place across accounts by ID, keeping homonyms separate. When the same place changes through time, attach each relationship to its period. A source edition identifies the evidence. A relation edition identifies the target continuity. Record the candidate scenario and relevant conditions separately. Use the same wording for comparable scopes.

When a number is derived, record a separate claim with the correct basis and cite it along with its inputs. For instance, a text giving three days on horseback supports a duration. A distance estimate needs a stated route, moving hours, speed assumptions and a separate inference. Never silently turn an unsupported number into a direct observation.

1. Match entities across names, periods and media. Preserve each original observation, including the observer's position and any schematic distortion. Merge compatible details. Keep mutually exclusive locations as alternatives and explain any preference. Never average them together.
2. Record relations before dimensions. Trace river order, barriers, directions and sight lines. Reserve independent clues for later checks where possible. Identify clues used to fit the map so they cannot double as independent validation.
3. Estimate in-world distances, elevations, slopes and areas. Keep the original medium's scale and limits. Never convert minutes of gameplay directly into geographic distance. For journeys, record the path, travel mode, terrain, speed assumptions, moving time and elapsed time with stops. Sum route segments separately from endpoint separation. Check scale against independent building dimensions, population density, visibility or terrain where available.
4. Satisfy established relationships and infer from evidence first. Fill remaining gaps using local natural processes, respecting explicit departures from real-world physics. Use original design only where the setting and constraints still leave room.
5. For every important choice, link claim IDs, assumptions, units, calculation, uncertainty or range, alternatives and the reason for the selected value. Record its basis as **direct statement**, **observation**, **inference**, **simulation**, **original design** or **unknown**. Track adoption separately. Approval never changes the basis.

When a working map exists, reuse its uploaded source or add it with its edition, creator and limitations. Select it for **地图概览** and mark key locations such as a disputed crossing or a missing survey. Explain what needs checking at each point and link the relevant task. Recheck positions whenever the image changes. These marks locate work on a particular image. Record any resulting geographic constraints separately with their evidence and units.

### Decide when to stop a pass

| Pass | Deliver before moving on | Leave open and revisit when |
| --- | --- | --- |
| Investigation | Review the four families for the stated scope, trace important claims and describe gaps and disagreements in coverage. | Unavailable items may remain unknown. Reopen if new evidence can change the scope or a critical location. |
| Spatial relationships | Identify major places, connections and barriers. Inspect warnings, compare alternatives and state which decisions each uncertainty blocks. | Defer missing coordinates and secondary features. Revisit if a contradiction changes the broad layout or scale. |
| First map | Give the supported area, frame, units, limits and independent checks. Identify which surfaces are unknown. | Defer local refinement until it changes travel, drainage, visibility or another stated goal. A finer grid alone adds no evidence. |
| Handoff | Record the last result and next concrete task, unresolved dependencies and why work stopped. Keep the previous version recoverable. | Resume from the current revision and check new replies or changed sources first. |

Use existing tasks, coverage and activity to record these decisions. A count of records or zero automated warnings cannot establish completeness.

## D. Deliver readable geography

Reuse suitable community tools and formats where possible. Adapt or combine them to preserve the [base map agreement](base-map.md) fields. Make the world, era, version, approval state and lineage easy to find. Include stable entity IDs and aliases, origin, axis directions, horizontal units, vertical datum, extent, local resolution, uncertainty and missing-value conventions.

Store land, bed and water surface elevations separately. Derive depth as water surface minus bed only at a matched location, datum and water state or time. Keep an unlocated section tied to its known relative position. Preserve unknowns explicitly. Dense output cannot increase source accuracy.

Connect values to evidence, decisions, inherited records and affected dependents. Supply enough information to recover the geography without the original model, generator or renderer. The rehearsal's numbers and file choices apply only to that example.

## E. Verify and submit changes separately

Reload the delivered records. Replay travel along the actual route. Check upstream and downstream order, tile seams, elevations, depths, spatial relations and evidence coverage. Compare with reserved clues. For each check, record inputs, method, result and untested scope. Label arithmetic replay separately from independent corroboration. Investigate contradictions in sources and assumptions while preserving the original evidence.

Classify each change against the preserved version.

| Kind | Action |
| --- | --- |
| New evidence | Append the source and claims, preserving earlier records. |
| Gap fill | Offer the new value and its derivation as a separate addition if all adopted values can stand. |
| Revision | Propose review for any change to adopted work, including earlier AI designs or a gap fill that forces a river, settlement or coordinate frame to move. |

**Revision proposal template**

| Baseline and target IDs | Current and proposed values with units | Evidence, alternatives and reason | Affected objects and judgments | Checks and gaps | Recovery and review state |
| --- | --- | --- | --- | --- | --- |
| [version, region, field] | [old → candidate] | [claim IDs and rationale] | [direct and indirect effects] | [results and open questions] | [how to restore, pending review] |

Anyone can propose changes. Keep independent proposals separable and the shared baseline intact pending review. Final review authority remains open. Give the next author a way to verify the baseline is unchanged, repeat calculations, locate pending requests and continue work without relying on this conversation.
