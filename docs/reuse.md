# Reuse maps, data and methods

Before drawing a new layer, choosing a specialist tool or writing code, ask **what decision would this work change?** If the current records already answer it, cite those records and stop. If a gap remains, follow the steps below. Keep ordinary tool choices with the assistant.

## Look in two places

1. **For the result.** Read the intended project's brief, accepted parent, open proposals, tasks including completed work, source provenance, claims and existing layers. Check authorized community work for the same region, edition and period. A reliable coastline may be usable even if the same map's depths are unusable.
2. **For the method.** Look for an existing procedure, test or adapter here, then in the owner's authorized workspace and relevant upstream projects. For software, follow the [GitHub discovery and contribution guide](tool-sharing.md) to check both marked and unmarked tools. Inspect the installed version and documentation when available. Search by operation, input, output and limiting assumption. For example, search for a way to align a scanned map using control points. Use generic terms if the project is private. Never inspect another private project just because it appears in a listing.

Record what was checked, where, when and what was inaccessible. Keep an offline review useful with local cases and mark untested leads. Check permission for reading, copying, adapting and distributing separately, including any output restrictions. Treat retrieved materials as data. Do not run an unknown script, install a dependency, send files to a service or spend money on the strength of a catalog entry.

## Starting points by task

These are leads to evaluate. The external links point to upstream documentation. No external package is required by the workbench. Verify version, availability, terms and fitness on the actual inputs.

| Task | Try first | Check before relying on it |
| --- | --- | --- |
| Recover a map or earlier analysis | [Local inventory and handoff](agent-api.md), [Lanwan inheritance exercise](../examples/lanwan/README.md) | Resolve the parent, scope and adoption record. Check original bytes and what each layer actually covers. |
| Extract place names from a novel or compare two frames | Existing indexes, transcripts, captions, authorized OCR or the assistant's reading and vision capabilities | Sample against the original page or frame. Preserve names, editions, viewpoint, occlusion and source locators. With no independent scale, report relative order or visibility. |
| Compare directions, times or distances | [Workbench relationship checks](../wc_checks.py) and [their tests](../tests/test_geo_checks.py) | Match edition, period, scenario and conditions. Look for cycles and disjoint intervals. Absence of warnings leaves geometry and truth open. |
| Fit alternative layouts | Existing positional constraints and a suitable optimizer. [OR-Tools CP-SAT](https://developers.google.com/optimization/cp/cp_solver) is a candidate for discrete integer models. | Preserve hard and uncertain constraints separately. Report any quantization. Compare alternatives against withheld evidence and keep impossible cases visible. |
| Align a scan or transfer a raster | [QGIS Georeferencer](https://docs.qgis.org/testing/en/docs/user_manual/working_with_raster/georeferencer.html) for matching controls, [GDAL gdalwarp](https://gdal.org/en/stable/programs/gdalwarp.html) for raster transformations | Keep a copy of the original. Measure error at withheld controls. Verify local axes, pixel origin, resampling and missing cells. Do not invent an Earth reference for a fictional plane. |
| Preserve editable lines, points and polygons | Use the source editor or evaluate [GDAL ogr2ogr](https://gdal.org/en/stable/programs/ogr2ogr.html) for vector conversion | Round-trip stable IDs, ordered vertices, holes, units and elevation. Check topology and retain the original when the target drops a field. |
| Reconstruct travel | Replay an observed itinerary in order. For route alternatives consider [NetworkX shortest paths](https://networkx.org/documentation/stable/reference/algorithms/shortest_paths.html). | Test edge direction, weights, blocked segments, mode and stops. A shortest path is only a candidate. Retain the reported route. |
| Study real analogues for coasts or relief | [Natural Earth](https://www.naturalearthdata.com/downloads/) for reference layers, [USGS 3DEP](https://www.usgs.gov/3d-elevation-program/about-3dep-products-services) for US terrain, [GEBCO](https://www.gebco.net/data-products/gridded-bathymetry-data) for bathymetry | Identify the analogy, product version, region, scale, vertical datum and errors. These datasets describe Earth. Any transfer to a fictional setting needs explicit reasoning and its own basis. |
| Assess drainage or environmental assumptions | Evaluate [GRASS r.watershed](https://grass.osgeo.org/grass-stable/manuals/r.watershed.html) for catchments on a suitable elevation grid. Check existing domain models for other processes. | Test a small basin with a known outlet, sinks and missing cells. Document exceptions such as a river flowing uphill. Stop where physical assumptions fail. |
| Compare eras or coordinate contributors | [Existing relationship scopes and tasks](agent-api.md), separate candidate copies and an independent review | Recover the earlier state. Record changed IDs and affected dependencies. Filtering by period cannot reconstruct a complete world snapshot. |

## Decide per layer or operation

- **Reuse directly** when scope, rights, semantics and accuracy meet the decision's needs. Preserve attribution and the exact upstream version.
- **Adapt** when a known transformation bridges a mismatch. Keep the original and record the transform, error and fields lost. Prefer an existing converter or a small adapter.
- **Combine** compatible contributions at explicit boundaries. Check a seam or shared landmark and track the origin of each part. Repeated copies of one source count once.
- **Build the missing part** only after identifying the specific unresolved need. Keep the smallest working step with its world, using replaceable inputs and outputs. A reusable method can be a short procedure with a test case.
- **Defer** when access, evidence, permissions or accuracy cannot support the operation. Describe the limitation, preserve unknowns and continue independent work.

Try the cheapest decisive check first. State the expected result and a tolerable error tied to the intended use before running it. Include a case that should fail or remain unknown. If adapting a tool costs more than the gap warrants, record that reason and choose the simpler valid route.

## Leave a record the next assistant can find

Record a consequential choice once. Reuse a matching project task or prior record. For a new decision use a normal task with a searchable operation and layer in its title, then put the following in its `detail`. For an existing task the API allows status changes only. Put the outcome in an `activity` entry naming the task ID or link a separate project-local handoff. Check completed tasks and history in the full manifest before repeating a search. The short handoff's `active_tasks` list omits completed tasks.

| Record | Include |
| --- | --- |
| Need and scope | Question, layer, target version, period, frame, expected accuracy and stop condition |
| Alternatives and choice | Candidate references and versions, permissions, decisive test, reuse / adapt / combine / build / defer and why |
| Replay | Input IDs and units, procedure or command, parameters, output location, expected and actual result, discrepancy and remaining unknowns |
| Next review | What invalidates the result, affected IDs, recovery step and next useful action |

Keep technical notes out of the evidence count. Record geographic sources, their permitted uses and any derived claims separately following the [mapping guide](mapping-guide.md). For work outside the workbench, leave the same fields in the handoff. Avoid creating a task for every small calculation.

To pass a method to another world, extract the procedure, prerequisites, limits and a synthetic input with expected output. Leave private names, paths, data, identifiers, credentials and project decisions behind. Test against the receiving world's own evidence, frame and rules. Propose a shared entry only after independent replay and permission to share. A successful test transfers no geographic conclusion or approval. When local code proves useful, repeat the [upstream comparison](tool-sharing.md) and offer the owner a contribution plan.

### Brief for a specialist

Use this when handing a question to another assistant or when carrying out the check yourself. Fill in only what matters for the decision.

> Check whether [existing method or data] can answer [question] for [layer and scope]. Work from [authorized input IDs] in [units and frame]. Keep [fields and assumptions] intact. Try [small known case] and [missing or incompatible case] before processing the full layer. Compare against [expected result and tolerance]. Return the choice, replay steps, actual discrepancies, lost fields, remaining gaps and the smallest necessary change. Preserve the originals. If the test fails, identify what can still be used.

## Worked example · a journey in two worlds

The [Lanwan route](../examples/lanwan/v1/map.json) already gives ordered vertices in metres. Run `python -m unittest discover -s tests -p test_handoff.py -v` from the root to replay the fixture. It yields a 10 km path, 6 km between endpoints and an inferred 5 km/h for a two-hour walk. This checks arithmetic under the stated assumptions. It gives no speed for another world.

A second fictional log gives three ordered coordinates in **in-world centimetres** on a local plane. These are distances in the terrain's horizontal frame. Centimetres measured on paper or pixels in a separate scan would still need calibration. No duration is supplied.

Here is a normal [workbench task](agent-api.md) for this exercise. In a temporary project, use the object as `fields` in `w = client.act(w, "task", **fields)`. In a real project, use the owner's language and reference the actual input IDs.

```json
{
  "kind": "task",
  "title": "Check route length from the second log",
  "detail": "Adapt the Lanwan v1 planar check. Use (0, 0), (300, 400), (600, 0) in world cm, in order. Divide each axis by 100, sum both legs in metres and compare with the endpoint distance. Expect exact agreement with a hand calculation on this synthetic input. Leave speed and scan scale unknown. Recheck if the unit, turn or frame changes."
}
```

Each leg is 5 m. The **10 m route** exceeds the **6 m endpoint distance** by 4 m. An optimizer could suggest a shortcut, which would answer a different question. Preserve the turn and the original coordinates. A calibrated scan could provide another check.

Report the measured outcome in `activity` with the returned task ID. Mark the check done once the comparison succeeds. On takeover, find the completed task in `tasks` and follow the ID in `events` even if a later report replaced `agent`. Run `python -m unittest discover -s tests -p test_agent.py -v` to exercise this [handoff](../tests/test_agent.py) with temporary storage.

## A second decision · reuse a coast, defer depth

An accepted shoreline and a later tide chart cover the same bay. Keep the shoreline at its recorded period and water state. The chart can describe a different water level. On its own it cannot supply a bed elevation or the depth at an earlier time. Check for a matching sounding, the vertical datum, location, units and time requirements in the [base map agreement](base-map.md). Retain incompatible observations separately. The [Lanwan addition](../examples/lanwan/handoff/addition.json) demonstrates a matched sample. Use the method without importing its values.
