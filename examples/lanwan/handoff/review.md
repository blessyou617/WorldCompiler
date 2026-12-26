# Lanwan takeover review

Keep [lanwan-v1](../v1/map.json) as the reference. Credit the WorldCompiler first mapping exercise. Its approval is hypothetical. Both proposals remain local, separate and unapproved.

## Scope and inheritance

During Pass 2 I checked the [first index](../v1/evidence.json), [coverage report](../v1/coverage.md), map and [second packet](incoming.json) under Lanwan, Yangang and Songdu, including their Chinese names and English extractions. The two incoming sources and claims supplement the index by reference. No newer map or competing release appears in these packets. External history and reuse rights are unverified.

| Scope in lanwan-v1 | Check | Result | Reason and evidence | Action |
| --- | --- | --- | --- | --- |
| Whole map | Lineage | Pass | World lanwan, no parent, packet names this base | Inherit by ID |
| Whole map | Period and edition | Unchecked | Single unspecified setting, no dates or editions | Avoid cross-era alignment |
| Both packets | Attribution and rights | Question | Exercise provenance supplied, original authors unknown, local use only | Keep local |
| Primary records | Coverage | Question | Log, survey, table and supplement available as statements. Erratum figure missing | Keep survey pending verification |
| Community notes | Independence | Pass | retelling follows walk back to log | Count one journey |
| Visual record | Scale | Unchecked | board gives direction alone, no actual frame | Preserve direction only |
| Real-world references | Applicability | Unchecked | None supplied | No speed or width prior |
| Points | Frame | Pass | frame and all three point claims match the map | Reuse local plane only |
| R1 | Spatial order | Pass | Reserved log claim order agrees with surveyed x values | Checks direction only |
| R1 | Length and time | Pass | Replay below matches route.inference | Inherit conditional speed |
| P2 | Conflicting evidence | Question | alternate_point contradicts songdu | Review downstream effects separately |
| F1 and X1 | Location | Question | river and section each say east of P2 | Keep both unlocated, reach and width unknown |
| X1 | Depth semantics | Pass | Single instant T1, assumed common datum, separate land, bed and water | Retain matched samples only |
| Other terrain | Slopes, seams and flow order | Unchecked | No relief, tiles or upstream controls | No extrapolation |

## Arithmetic replay

Resolve R1 through points in order, in metres east and north from Yangang. P1 (0, 0) to W1 (3000, 4000) to P2 (6000, 0) gives two legs of sqrt(3000² + 4000²) = 5000 m each. The endpoints are 6 km apart. Assuming this test route represents the walk and ignoring slope, 10 km divided by 2 hours gives **5 km/h**. Constant walking without stops makes elapsed and moving time equal. No independent speed, distance or error estimate is available.

At X1, use elevations in metres positive upward from mean sea level. West is land at +3 m, so depth is inapplicable. Middle depth is +1 minus (−4) = **5 m**. East has water at +1 m and unknown bed and depth in v1. Sample order supplies no spacing.

## Next review

* Preview [the addition](addition.json) only if its base, target and required fields match. The matched east_bed statement fills a gap and implies **3 m** at T1 under the same datum assumption.
* Keep [the revision](revision.json) as a scenario. The unverified P2 would change the route, speed, extent and the reference for both eastern features. Neither alternative has independent metric confirmation.

> Could you supply the missing figure page accompanying the Songdu correction, including its edition and coordinate legend? Both packets lack the page needed to check whether (6500, 0) supersedes P2 in this frame. We can review the eastern sounding while retaining the surveyed point.

To recover, ignore both proposals and load v1 alone. From the Lanwan folder, compute SHA-256 for each relative path in [the inventory](../v1.sha256) and compare with its listed digest. All three matched before and after this review. The inventory itself remained at SHA-256 `75584bb095330c816242c477e038c4f2516a0d6629d1125d3a2f7c6488d18f30`.
