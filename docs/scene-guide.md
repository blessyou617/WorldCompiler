# What draws a walker closer?

“The green light on the ceiling went out every time a boat passed. I wanted to see the water.” Keep that small memory even if nobody can yet place the room. It gives the next investigator two questions. Where could moving water light a ceiling? Would a walker follow the changing light to a window?

## Begin with a moment

Use the [mapping guide](mapping-guide.md) to recover the place, period and evidence. Look for a moment someone remembers, including quiet ones without a destination. Preserve the speaker's words, what changed, what they felt and what they did. Keep a personal memory, an account in a source and a proposed experience distinguishable. Give a passage, frame or timecode for the account. A wish to feel at home can guide design without establishing a childhood house on the map.

Describe what someone standing there could notice before naming its possible cause. Record direction, distance if known, posture, foreground, skyline and the first detail that breaks the pattern. Trace light from its source to the surfaces it touches. What stays in shade? What moves, catches light or disappears? Keep weather, sound, smell and texture where they matter. Distinguish a sound in the world from music added in editing. Keep unlocated impressions and conflicting accounts intact.

Look for details that recur across independent memories, passages or shots. Keep each account with its speaker, edition and conditions. A repeated image can suggest a landmark worth investigating. Trace copies to their common source and avoid assuming everyone remembers the same thing. Record quieter accounts too, especially where someone noticed a different cue at the same place.

## Check a proposed landmark

Name the exact part in question. Seeing a roof edge, recognizing a station and deciding to walk there need different support. If a journal ends with a glimpse, leave recognition and the next turn unknown. Reserve a negative finding for a report or test that actually rules something out.

1. **Terrain.** Recover the [map version and frame](base-map.md). Add eye height to ground elevation. Compare the rays to the lower and upper edges with the intervening profile in the same datum. On a short flat reference plane, ray elevation at horizontal distance `x` is `eye + (target − eye) × x / range`. Use horizontal range to the target. Check between samples only where the surface is known.
2. **Obstructions.** Include buildings, foliage and temporary barriers. Check openings and the feature's width where relevant. State what clears, what is hidden and the margin. A single profile tests only its slice. If uncertain heights could reverse the result, give both outcomes and the missing measurement.
3. **Weather and light.** Check haze, rain, glare, shadows, background contrast and apparent size under the reported conditions. Look for an independent observation. A clear ray alone cannot establish that someone noticed a detail. Apply local exceptions only within their stated place, time and effect.

For each factor checked, report **clear**, **partial**, **blocked** or **unknown**, giving the reason and limits. For example, terrain can be clear while branches hide half the roof and the light is unknown. Distinguish a geometric result from a sighting. Preserve a sound or a feeling even when the visual question has no target.

To investigate why a landmark looms, compare how much of the sky it occupies from successive positions. For a vertical feature at one horizontal range on the local plane, its visible angular height in radians is `atan2(visible_top − eye, range) − atan2(visible_bottom − eye, range)` for a single visible interval. Measure the skyline and foreground too. A large angle alone cannot tell you whether the place feels imposing.

For a fleeting glimpse from a moving boat, sample along the crossing. Record position, heading, time, eye height above the water and the water level. Mark the last obscured view, the first glimpse and the next disappearance. Compare the same positions in clear air and mist. Keep the intervals between observations uncertain unless you know how the surface and visibility changed. A single glimpse gives no frequency for future crossings.

## Leave room to explore

What might make a walker turn, linger, go closer or turn back? Suggest one change in perspective that could reward curiosity. A designer might propose a ferry crossing a green canal outside that window. Keep the proposal separate from the remembered light. Check access independently. Keep other approaches and the choice to stay. Observation points sample a place without prescribing a route.

Change one condition at a time. Try another eye height, the same view in mist or a separate terrain proposal. Recheck affected views and paths against the preserved parent. To test attraction, offer fresh walkers comparable views with and without the cue, without a marker, named goal or forced camera turn. Record unprompted movement, pauses, later recollection and other explanations. Until tested, describe the invitation as a hypothesis.

Follow the [agent API](agent-api.md) to save a `scene`, its origin and checks. Tie each definite result to supporting claims, the viewpoint and the target. Record `visible_from` separately only when evidence supports the named target seen from the observation point under the stated conditions. Leave the next check that could change the conclusion with the handoff.

Try the [offline exercise](../examples/scenes/packet.md) before reading the [review](../examples/scenes/review.md). Open the [interactive section](../examples/scenes/profile.html) locally to compare six cases and two evenings. It uses only the fictional packet.
