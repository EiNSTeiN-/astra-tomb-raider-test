# Inspecting the shutter operator in its actual frame

The nine shutter catches retain their original 78 cm operating stance and hand
animation. A fresh assembled-game inspection confirms contact at all nine
catches and resolves visual-audit finding VA-278 as a capture-order error.

The previous inspection posed the hands, then called `restoreCamera` to set up
its view. That arrival method also rotates the avatar to the camera heading.
It changed the character's heading by 0.75 radians after the hands had already
been solved against their world-space grips. Capturing without another player
update therefore measured a pose the ordinary active frame does not render.

A controlled full-game comparison at shutter zero reproduces the preceding
38.526 cm and 38.341 cm middle-knuckle errors only after that late arrival reset.
With the ordinary player, camera and decoration update order, the corresponding
errors are below 0.00001 mm. The next ordinary update also recovers contact after
the deliberately invalid reset. This comparison measures hand geometry; it does
not supply the whole-body intersection coverage described below.

The public [inspection helper](../scripts/inspect-shutter-contact-browser.js)
sets the arrival camera **before** warming the controller. It starts the actual
turn and steps player, camera and decorations in their normal order. It exposes
actual skinned hand geometry, body and lens legality, and every rendered
character vertex against the station's fixed stone. It runs on disposable
development progress and does not step enemies or combat.

A fresh 960 × 600 High browser run on runtime commit `fa326708` starts from a
prepared stage-five fixture and completes all three catches at each of the
three shutters. This is an assisted mechanism inspection, not an earned mission
playthrough. The nine native views at turn phase 0.8 seconds are reviewed:

- All 108 palm/finger groups have their nearest sampled surface within
  **−0.455 mm to +2.469 mm** of their finite grip cylinder, inside the existing
  contact tolerances. These are surface-contact minima, not a claim that every
  vertex lies on the cylinder.
- All **432,855 character-vertex observations** have zero intersection with
  the station's fixed stone. Body and lens positions are legal; health stays 100.
- Every catch finishes and becomes idle; the final saved turns are `[3, 3, 3]`,
  all three station records are complete and the return deck is enabled.
- Shader links succeed, WebGL reports no error, and the browser records no
  application errors or warnings. All 602 source, runtime-asset and inspection
  input hashes remain unchanged; the browser and preview close afterward.

![The second shutter during its third catch, captured after the ordinary pose updates.](images/shutter-contact-inspection/second-shutter.webp)

The figure is a lossless WebP whose decoded pixels match its native PNG.
The existing delivered-character regression also passes all nine catches and
162 sampled poses, including the reach, release and regrip sequence. These
checks support the retained shutter animation and fixed-stone margin. Broader
changed-state, route and whole-world acceptance remain in the
[playable-world audit](visual-audit.md). No runtime code or external asset
changes are part of this inspection correction.
