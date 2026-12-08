# Physical contact at specialized field stations

Eighteen specialized field stations accepted standing bodies inside their
visible fixed stone. They now register their permanent opaque geometry with
the existing movement, support and point-query kernel. The repair also keeps
the shutter wheel's original operating stance clear of its physical pedestal.

The finding follows the [rain garden contact repair](rain-garden-stair-end.md).
A subsequent browser audit builds every chapter and compares sampled points
inside the standing body with actual delivered station meshes. For an opaque
closed mesh, a ray that first exits the surface identifies a point inside its
stone. The same world position is then checked with the game's movement query.
This reproduces the missing collision independently of a camera angle or a
station's bounding box.

| Chapter             | Specialized stations audited | Centres accepting bodies inside fixed stone before repair |
| ------------------- | ---------------------------: | --------------------------------------------------------: |
| The Verdant Veil    |                            6 |                                                         0 |
| Beneath the Sands   |                            6 |                                                         3 |
| A Silence of Snow   |                            6 |                                                         6 |
| The Drowned Kingdom |                            6 |                                                         2 |
| A Heart of Embers   |                            3 |                                                         3 |
| Where Eagles Sleep  |                            0 |                                                         0 |
| The Night Below     |                            3 |                                                         3 |
| The Last Meridian   |                            3 |                                                         1 |
| **Total**           |                       **33** |                                                    **18** |

The affected families are the eastern reflector, frozen stair locks, shutter
stations, coral-pump components, freight-cart stations, echo-causeway relays
and the crane's fixed inspection stand. Some other stations already use their
mission's physical construction, while an intentionally empty delivery point
can remain clear.

The registration retains closed permanent meshes. Transparent inscriptions,
zero-thickness artwork and animated
controls are excluded from the static assembly. Removable lock ice gets a
separate assembly controlled by its visibility: releasing the lock removes its
physical ice together with the visible shards. Raised furniture keeps finite
vertical bounds above its operating floor.

The shutter uses a **32 cm body margin** beside its catch knobs, preserving its
original stance, wheel and grip positions. A focused browser check
finds no fixed-station intersection among **48,095 rendered character vertices**
at the sampled turning pose. The continuous three-tier regression walks around the
pedestals before joining the stairs. It still crosses each exposed gap, closes
all nine catches, and returns by the released service stair. Every simulated
turn update checks the aligned body against the real movement predicate.

All **78 relevant tests across thirteen files** pass, including the complete
specialized mission routes, generic field-station contracts, arrival recovery,
all eighteen reproduced centres and removable ice.

The general post-repair browser pass checks all 33 delivered stations without a
remaining accepted body-in-stone centre or failed landing-height recovery. The
final focused snow repeat checks all six snow stations after the shutter margin
adjustment. Both passes retain their frozen input hashes and close their
browsers. The regression suite includes all eighteen reproduced centres, nearby
arrival recovery, an omitted-kernel negative control and removable-ice visibility.

The production build passes keyboard input at 960 × 600 High and simulated
touch at 540 × 900 Performance. A prepared older save starts inside the upper
echo-relay pedestal. Both clients recover **1.5 m** beside it while retaining
the saved **7.2 m** elevation, then move **0.6 m and 1.5 m** through normal input
at health 100. Four complete-store comparisons across reload and chapter start
agree after excluding only `lastPlayed`. Served JavaScript/CSS hashes match the
build, the development hook is absent, and all four captures are reviewed.
There are no application errors or warnings; owned browsers and preview servers
close afterward.

The focused pose review initially recorded a separate hand-contact discrepancy.
A [corrected inspection](shutter-contact-inspection.md) identifies its cause:
the capture helper reset the arrival camera after posing, rotating the character
without updating its hands. Preserving normal frame order passes all nine
catches, with 432,855 character-vertex observations clear of fixed stone. The
original stance and animation remain. These are targeted contact checks within
the [open playable-world audit](visual-audit.md).
