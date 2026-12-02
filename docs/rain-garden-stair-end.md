# Rain garden stair end and station contact

The jungle irrigation terrace now has fitted stone across the exposed end of
its west stair. Its three field-station pedestals also stop the explorer from
walking into their visible stone. The work follows two findings from the wider
playable-world review: a broad unfinished-looking stair face, and an actual
body intersection reproduced during a continuous browser walk.

## The exposed retaining face

Three rays through the original High overview identify the last full-height
stair slab, at garden-local Z approximately −0.01 m. It is 2.6 m wide and 5.6 m
high. Its broad, almost planar face contrasts with the surrounding dressed
piers. This was a surface-composition finding; the rays did not show a floating
slab or a terrain gap.

![Before: the broad stair end beside the dressed terrace piers](images/rain-garden-stair-end/before.webp)

The replacement uses the existing original fitted-stone builder, continuous
backing, and the jungle's credited stone material. Every vertex stays within
the preceding slab envelope, including its 0.32 m depth. The stone crowns are
limited to that envelope where the slab meets the existing platform. The
walking deck heights and stair dimensions are retained.
The context pair reuses the exact numeric camera. The first is a fresh-chapter
overview; the final capture uses prepared stage-two progress to exercise the
garden, so unrelated completed gate states can differ.

![After: fitted stone across the same stair end, from the same overview camera](images/rain-garden-stair-end/after.webp)

![The backed stone joints in a closer High view](images/rain-garden-stair-end/end.webp)

## Physical station pedestals

The first browser ascent reached the channel station through ordinary movement
updates. The controller accepted the station centre at terrace height, leaving
the explorer embedded in its pedestal. The station-specific builder had drawn
the fixed stone without registering movement solids.

![Before: the accepted centre stance intersects the channel pedestal](images/rain-garden-stair-end/station-before.webp)

All three garden stations now register finite collision assemblies from their
fixed opaque meshes. Transparent lettering and the animated wheel are excluded
from that static assembly. This retains the actual pedestal, spindle, sign and
post shapes, with the existing body-clearance rules. A control remains usable
from its clear front approach. Low stone can still support a legitimate step;
the controller must keep the body above it rather than inside it.

![After: the explorer stands on the terrace in front of the physical station](images/rain-garden-stair-end/station-after.webp)

## Verification

All **39 selected tests across seven files** pass. They cover the garden route,
field-station collision and support, arrival recovery, nearby rainkeeper masonry
and foundation behavior. The new delivered-wall regression sends **903 rays**
through the end face: every sampled joint retains opaque backing, with measured
recess depth inside the old slab bounds. The preceding plain block is a negative
control for the joint-depth check. Existing tests retain all 45 stair/channel
contacts and the complete west-stair, water-lift and return route.

The station regression first fails against the preceding builder because the
pedestal centre is accepted. After the repair, all three centres reject a
standing body, sustained approach remains within control range, retreat settles
back onto the operating floor, and embedded older arrivals recover nearby at
their landing elevation.

The final High browser pass reviews ten frames, including the two original
overview cameras, three close graphics-preset views, continuous ascent/return
views and all three station approaches. Both overview eye/target pairs compare
exactly with the preceding survey. The assisted walk advances **791 ordinary
controller updates**, with zero invalid body or camera positions and health 100. All three embedded station centres are rejected, while native front
stances and nearby landing-height recovery are legal. All 604 frozen runtime,
asset and helper hashes remain unchanged through the pass. Shaders link, GL
errors are zero, and there are no application errors or warnings.

The production build passes native keyboard movement at 960 × 600 High and
simulated touch at 540 × 900 Performance. The explorer moves **0.6 m and 1.2 m**
from the final tread onto its adjoining platform, retaining the 5.6 m saved
elevation and health 100. Four complete-store comparisons across reload and
chapter restart agree after excluding only `lastPlayed`. Served JavaScript and
CSS hashes match the build, the development hook is absent, and all four
production captures are reviewed. There are no application errors or warnings;
the owned browsers and servers close afterward. The preceding complete suite
passed all 1,393 tests at `4420fde`; the 39 selected checks above apply to this
repair. Headless rendering uses llvmpipe, so these movement distances are input
checks rather than performance measurements.

The broader audit also reviews 110 initial-state structure frames across all
eight chapters, covering 18 special structures, 18 sky bridges and all 21 cable
course roots. Seven repeated camera pairs leave 103 unique stances. Four cavern
exterior observers are unavailable and need interior views. A coastal capture
retains an ANGLE Vulkan performance warning: its source explicitly flushes and
ends the render pass when reserved queue serials run out. All requested coastal
images exist, shaders link, GL errors are zero, and frozen inputs are rechecked;
the original strict warning failure remains recorded. See the
[ANGLE implementation](https://chromium.googlesource.com/angle/angle/+/39f29f65c4016534844af790d9933169dfb8b8ec/src/libANGLE/renderer/vulkan/ContextVk.cpp).

These are local art, contact and route checks. They do not establish complete
human playthroughs, consumer hardware frame rates or commercial AAA parity.
Changed states, remaining interior views and wider continuous routes remain in
the [open playable-world audit](visual-audit.md).
