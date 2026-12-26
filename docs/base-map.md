# Minimum base map agreement

A base map is a versioned description of physical geography with enough context to read its values and judge their limits. It may span a manifest, tables, surface files and notes. Deliver the actual samples or surfaces along with their interpretation. A seed, a prompt, a picture, a scene or a graph of place names alone cannot recover them.

This agreement describes meaning. The [Lanwan example](../examples/lanwan/README.md) uses small JSON objects, local identifiers, metres and a separate inventory of file hashes. Those choices are local to the exercise. A different representation is usable if a reader can answer the same questions.

## What travels with a version

| Component | Minimum information a reader needs |
| --- | --- |
| Identity | Stable world identifier, names, edition or continuity, mapped period or snapshot, coverage, map version, parent, contributor and adoption record. Separate a shared version, a working copy and a proposal. Keep a record of how to recover the parent. |
| Frame | Origin and location of any control points, axis order and positive directions, horizontal units, distance model and its limits, vertical sign, units and datum. Describe transformations between frames or keep them separate if alignment is unknown. |
| Coverage and accuracy | Spatial extent by layer, representation and sampling or resolution, measurement uncertainty, known distortions and missing-value encoding. Report local differences. A bounding box alone makes no claim of coverage between samples. |
| Features | Stable IDs for places, sections, routes, boundaries and other features. Keep names and aliases as attributes. Record splits, merges or replacements and preserve references across renames. Provide geometry or explicit spatial relations wherever possible. |
| Physical surfaces | Distinguish land surface, submerged bed and water surface. Specify the kind of each sample, its position or relative location, time or level condition and the extent where interpolation is justified. Keep relief, gradients and access limitations recoverable or explicitly unknown. |
| Evidence and choices | Link each consequential value to sources and claims, or to a derivation with inputs, units, assumptions, alternatives, error and rationale. Give unknowns a reason. Preserve original observations and incompatible alternatives. Each value needs both a basis and an adoption state. |
| Inheritance and dependencies | Identify inherited, added and disputed content by stable target and version. Link corrections to old and candidate values, impacted objects, validation, open questions, review state and recovery instructions. Record any authorization and attribution constraints. |

## Reading rules

1. Resolve references in the stated version. Use an explicit parent and well-scoped additions for a sparse working copy. Reject ambiguous or stale targets. Do not silently apply an open correction when loading either version.
2. Read the **basis** separately from **adoption**. A direct statement quotes or faithfully extracts a record. An observation describes something seen or measured. An inference follows from inputs. A simulation records a process and its assumptions. An original design records a creative choice. Unknown means there is no defensible value yet. Adoption records what the community has agreed to use. Even an approved inference remains an inference.
3. Missing, outside coverage, inapplicable and measured zero carry different meanings. Document how to distinguish them. A dry land observation does not supply a bed elevation. A water level alone does not establish depth. A known section with no surveyed coordinates can still carry ordered samples and relative constraints.
4. For elevations positive upward, depth equals water elevation minus bed elevation **at the same position, datum and water state or time**. Propagate missing or incompatible inputs as unknown. Investigate a negative result or contradictory classifications before adoption. Retain the original measurements.
5. Distinguish planar displacement, route length and travel over relief. Specify vertex order, dimensions used and any ignored slopes or stops. Document whether speed is an input or a result. Precision in computation says nothing about measurement accuracy.
6. Make a gap fill conditional on all accepted values remaining valid. A change to an accepted referent, coordinate system or dependent judgment requires a separate proposal, even if the edited field was empty. Recompute affected results for review without publishing a new baseline.

## Minimum recovery test

Give the bundle to a reader without the authoring environment. Have the reader identify the accepted version and evidence, reconstruct one feature and its units, recompute a derived value, locate a genuine unknown and name any dependencies that prevent a silent edit. The reader should be able to discard every pending change and recover the same baseline. Record which checks were possible and which require more material.

Use the [mapping guide](mapping-guide.md) for research, review and submission templates. The [roadmap](roadmap.md) keeps format, tools and governance decisions open.
