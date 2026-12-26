# Project status · Phase 1

## Starting point

The workspace was empty, with no Git history, local development rules, existing priorities or implementation to reconcile. There was no site, demo, terrain module, map format, example or test suite to migrate. The founder's realignment brief supplied the [twelve decisions](constitution.md) and the two fictional evidence packets. Its references to earlier software do not establish that any existed here.

The [mapping guide](mapping-guide.md), [minimum agreement](base-map.md) and [Lanwan rehearsal](../examples/lanwan/README.md) are ready for local use. The first-pass inventory and data have a dedicated local Git snapshot. The [roadmap](roadmap.md) describes future work.

## Handoff evidence

The first pass indexed and reviewed the supplied material before recording the map. We calculated a file inventory before introducing the second packet. A separate instance of the same model, without the original conversation or founder attachment, reconstructed the baseline from repository files and wrote the [takeover review](../examples/lanwan/handoff/review.md) and two pending changes. This is a **same-model rehearsal**. The first map's approval is a premise of the exercise.

| Check | Observed result | Limit |
| --- | --- | --- |
| Sources | Five first-pass records and thirteen claims. The log and its retelling supply one independent journey account. | No external research, source images or verifiable real-world analogues in this closed exercise. |
| Geometry | Two 5 km legs give 10 km along the route. Endpoints are 6 km apart. Two hours without stops imply 5 km/h. The reserved direction agrees. | Planar test route. No independent speed, gradient or accuracy check. |
| Water | West is land at +3 m. Middle depth is 5 m. Eastern depth remains unknown in v1. The [addition](../examples/lanwan/handoff/addition.json) yields 3 m for the matched sample. | Assumes the same elevation datum. No measured section coordinates, width, spacing or continuous terrain. |
| Dispute | Songdu stays at (6000, 0) m. The [revision](../examples/lanwan/handoff/revision.json) tests a 500 m eastward shift separately. Holding the turn and duration fixed gives about 10.315 km and 5.158 km/h. | Missing figure page. Recheck the extent and both eastern relations if the correction is substantiated. No change has been adopted. |
| Preservation | All three files still match the pre-handoff SHA-256 inventory. An export of the first local commit recovered them and the inventory byte for byte. | Integrity against a known snapshot alone does not establish approval. |

## Reproduce the checks

From the repository root, run `python -m unittest discover -s tests -v` with Python 3.8 or later. The [seven tests](../tests/test_handoff.py) use the standard library and work offline. They cover local document links and entry points, the frozen file inventory, claim origins, route calculations, partial geography, the bounded addition and the separate correction scenario. See the [review](../examples/lanwan/handoff/review.md) for the human-readable replay, scope of inheritance and exact missing-page request.

All seven passed on Python 3.13.5. In a separate check, we changed six inputs one at a time in memory. The tests caught a false zero depth, a mismatched instant, a coordinate edit inside the addition, an unauthorized approval, a stale speed and a retelling counted independently. The files on disk stayed unchanged.

## Still open

The correction awaits its accompanying figure with edition and coordinate context. The sounding can be reviewed independently. Neither the absent page nor a review decision is needed to replay the exercise.

No cross-model trial, real community approval, adjacent terrain, flow direction, continuous elevation, first-person exploration or engine integration has been tested. No final storage standard, governance model or license has been selected.

The next useful experiment is a second, different original case or user-supplied material. Give a different model only the repository and evidence. Record where it needs help, especially around version conflicts and changes that cross a region boundary, before committing to a storage format.
