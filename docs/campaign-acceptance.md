# Campaign surface and playability acceptance

**Accepted on December 8, 2026.** The current campaign review found a rich,
coherent playable world with no outstanding placement or geometry defect in
the reviewed spaces and poses. All eight production chapter cases, sixteen
save comparisons and sixteen desktop/portrait captures are complete. The
evidence and its limits are recorded below.

VESPER runs entirely in the browser, using bundled runtime assets and local
storage. Its eight chapters have different environments, map plans and main
mechanism disciplines:

| Chapter | Map plan | Main goal |
| --- | --- | --- |
| The Verdant Veil | Branching jungle ruins | Restore the ancient sun gates |
| Beneath the Sands | Radial desert city | Reconnect the solar mirrors |
| A Silence of Snow | Mountain switchbacks | Awaken the monastery's bells |
| The Drowned Kingdom | Coastal islands | Drain the royal vault |
| A Heart of Embers | Volcanic spiral | Temper the obsidian key |
| Where Eagles Sleep | Connected sky terraces | Rebuild the skyward passage |
| The Night Below | Crystal caverns | Harmonize the crystal network |
| The Last Meridian | Observatory citadel | Complete the celestial alignment |

![The High jungle browser view at a native keyboard movement checkpoint.](images/campaign-acceptance/jungle-browser.webp)

The figure preserves the native PNG's decoded RGBA pixels in lossless WebP.
Its initial High verification run records 1.2 m of keyboard movement at health
100, then is interrupted while beginning reload verification. That run is
retained as a partial input/visual result; it is not counted as a completed
reload check.

The campaign includes 69 main objective configurations, 207 ordered field
actions, 96 journal discoveries, 48 supply caches, twenty-one climbing/cable
courses and eight optional missions. Movement, jumping, mantling, ropes, cables,
swimming/diving, guardian encounters, camps and physical mechanisms share the
existing save system. There is no minimum chapter duration.

The [playable-world audit](visual-audit.md) reviews all 77 main-court fronts,
all 69 intended sanctuary interiors and all 144 optional discovery locations.
The initial specialized-structure survey records 110 frames, with 103 unique
stances after duplicate pairs are identified. Native working-floor and water
views supplement constrained static observers. The
[restored-world review](restored-world-review.md) then covers all 57 specialized
roots, sky bridges and cable-course roots through 54 overviews and fifteen
native or alternate views. These are prepared-state and assisted observations,
with their actual scope retained in the subsystem notes.

The [regional field-station review](regional-field-stations.md) covers the 169
shared installations, and the [field-courtyard review](field-courtyards.md)
covers the 148 ground sites beside the climbing courses. Those published local
studies supplement the broad court, discovery and state views with working
positions, nearby circulation and physical-contact checks.

Observed fixed-stone intersections at the rain garden and eighteen other
specialized stations are repaired and regression checked. The separate
[shutter inspection](shutter-contact-inspection.md) identifies an arrival-camera
reset after posing as the source of its reported hand gap. All nine catches
retain contact with the ordinary update order and the original animation.

Three additional continuous circuits walk from chapter arrival through two
courts and back. They use the normal player controller and follow camera, with
no relocation between legs. Enemies and combat are excluded from these offline
route inspections; dedicated encounter and mission tests retain their separate
coverage.

| Circuit | Distance | Controller updates | Return error | Largest movement step |
| --- | ---: | ---: | ---: | ---: |
| Jungle | 597.51 m | 8,966 | 8.22 cm | 7.57 cm |
| Snow | 595.23 m | 8,907 | 6.81 cm | 6.87 cm |
| Cavern | 625.55 m | 9,426 | 7.29 cm | 7.68 cm |
| **Total** | **1,818.30 m** | **27,299** | — | — |

Every recorded controller update retains legal body and camera positions;
health stays 100. All nine native arrival images are reviewed, all shader links
succeed, and no application error or warning is recorded. The same 593 runtime
and asset hashes are retained across the three chapter runs. These circuits
supplement the published dedicated mission, bridge, climbing, local control and
submerged-gallery routes.

The complete automated baseline at runtime `4420fde` passes **1,393 tests across
252 files** without failure or skip. The subsequent two collision repairs pass
their relevant focused checks, including **78 tests across thirteen files** at
`fa326708`. The delivered-character hand regression also passes all nine catches
and 162 sampled poses. A full-suite rerun after those repairs is not claimed;
the later inspection checkpoints leave runtime source and assets unchanged.

The soundscape uses positioned environmental recordings and procedural voices,
distance attenuation, directional panning and occlusion filtering. Eight quiet
scores vary their instrumentation and objective accents. Actual Web Audio
checks cover eighteen voice kinds and 2,574 occlusion transitions at each of
22,050 and 48,000 Hz. The waterfall excerpt measures RMS 0.13918 at 3 m,
0.07394 at 36 m and zero beyond its range at 90 m; changing the listener side
reverses the stereo balance. All 69 objective score excerpts remain finite and
unclipped, with RMS 0.00682–0.00885 and peaks 0.03786–0.06582. The audio source
and five recording hashes still match that check.

These signal measurements support distance, music-level and routing behavior.
They do not establish subjective quality on every listening device. Current
headless rendering uses ANGLE/Mesa Vulkan llvmpipe under the shared five-CPU
allowance; its timings do not establish consumer GPU frame rates or commercial
AAA parity. The acceptance target is the reviewed rich, coherent playable world
without an outstanding observed placement or geometry defect, alongside browser
playability, local saves and the specified soundscape.

The production check uses Performance mode at 960 × 600 for keyboard cases and
540 × 900 for simulated touch cases. It enters each chapter through the real
launcher and briefing, moves through browser input, saves on pause, reloads the
launcher, then restarts the chapter. Each completed case compares the entire
application store twice after excluding only `lastPlayed`, checks horizontal
layout, verifies served JavaScript/CSS hashes against the build and confirms
that the development hook is absent. The first six cases complete in one batch;
the last two complete in a second bounded batch after the first batch's
configured twenty-minute verification limit. Its original limit failure is
retained. All 598 earlier inputs are rechecked before reuse; the final aggregate
rechecks both batches' 598 and 599 inputs, including the unchanged runtime,
build configuration and earlier report.

| Chapter | Browser input | Measured movement | Complete-store comparisons |
| --- | --- | ---: | ---: |
| Jungle | Keyboard | 1.200 m | 2 |
| Desert | Simulated touch | 1.800 m | 2 |
| Snow | Keyboard | 0.958 m | 2 |
| Coast | Simulated touch | 1.800 m | 2 |
| Volcano | Keyboard | 1.200 m | 2 |
| Sky | Simulated touch | 1.800 m | 2 |
| Cavern | Keyboard | 1.200 m | 2 |
| Observatory | Simulated touch | 1.800 m | 2 |
| **Total** | **Four keyboard, four touch cases** | — | **16** |

All cases retain health 100. Every world and reload capture is reviewed; there
are no application errors, warnings or horizontal page overflow in the accepted
cases. The production build passes with 2,054 modules and the existing
large-chunk advisory. Its application bundles match the preceding verified
runtime. Each batch closes its browser, contexts and preview afterward.

This completes the finite visual, route, input, persistence and sound-behavior
review for the current delivery. It combines the broad surveys with the
published subsystem checks rather than claiming every possible pose or an
unassisted eight-chapter playthrough. Historical audit rows retain their
original scope; consumer-device performance and subjective listening limits
remain explicit above.
