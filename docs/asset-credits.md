# Asset credits and provenance

The [specialized station contact repair](special-station-contact.md) registers
the existing original station meshes with the project's triangle collision
helpers. It reuses the credited scenery and character assets and adds no
external asset, recording or dependency.

The [rain garden stair end and station contact repair](rain-garden-stair-end.md)
uses the project's original fitted-stone geometry and finite triangle collision
helpers in `src/rain-garden-art.js` and `src/rain-garden.js`. It reuses the
existing credited jungle stone and vegetation. No external assets, recordings
or dependencies are added. Its documentation images are game captures.

The [desert interior solar records](solar-wall-records.md) use original project
geometry in `src/solar-wall-records.js` with the existing sandstone and bronze
materials. No external asset or dependency is added. Their five complete game
captures are converted losslessly to WebP with identical decoded pixels and
dimensions; the noon before/after pair retains the same numeric observer,
scene time and quality.

The [cistern sight gauges and lamp sockets](cistern-sight-gauges.md) use original
geometry in `src/cistern-gauge.js` and `src/hydraulic-lamp-geometry.js`, the
existing bronze shader, and shared glass, liquid and ceramic material settings.
No external asset or dependency is added. Its six figures are complete game
captures converted losslessly to WebP with identical decoded pixels and
dimensions; the paired studies retain numeric observers, time and settings.

The [coastal pump castings](coastal-pump-castings.md) use original project
geometry in `src/hydraulic-pump-geometry.js` and the existing original filtered
bronze shader, with a shared casing finish. No external asset or dependency is
added. Its six figures are complete game captures converted losslessly to WebP
with identical decoded pixels and dimensions. The matched pairs use the same
numeric observers, time and settings; the controller figure uses actual movement.

The [coastal shore growth](coastal-shore-growth.md) uses original project
saltbush geometry, vertex colors and placement code in `src/coastal-saltbush.js`,
`src/coastal-shore-plan.js` and `src/coastal-groundcover.js`. It reuses the
existing wind and instance materials without adding external assets or
dependencies. Its six figures are complete game captures converted losslessly
to WebP with identical decoded pixels and dimensions. Before views rebuild
the preceding published plant component in the same world; inspection views
hide the explorer, while the crouch figure uses the actual controller.

The [coastal cistern stonework](coastal-cisterns.md) uses original project
geometry and texture coordinates with the existing credited `palace-stone`
material textures. The documentation figures are captures of the game.

The [coastal pediment mosaics](coastal-pediments.md) use an original maritime
atlas generated for this project with OpenAI's built-in `image_gen.imagegen`
tool, without reference images. The [source record and exact final prompt](../asset-sources/coastal-pediments/sources.json)
retain the generated-source and lossless delivery hashes. The runtime WebP
is shared by the nine fitted fields; their geometry and tessera material are
original project code.

The [gallery paving and ceiling revision](gallery-lining.md) uses original
project geometry and the existing credited stone textures, character,
architecture, recordings and scores. No external model, bitmap, recording,
score or dependency is added. Its four figures are complete, unretouched
game captures converted losslessly to WebP with identical decoded pixels and
dimensions. The preceding-view figures replay the published shell and
survey-strip height; inspection cameras hide the explorer.

The [air-bell water revision](gallery-water.md) is original project shader and
lighting code, reusing the existing original filtered water-ripple field and
the credited game assets. No external model, bitmap, recording, score or
dependency is added. Its four figures are complete, unretouched game captures
converted losslessly to WebP with identical decoded pixels and dimensions.
The preceding-material figures replay the old water and light offset on the
same geometry; the upward inspection pair hides the explorer.

The [cast-metal weathering revision](bronze-patina.md) uses original procedural
shader code and the existing credited models, world surfaces, recordings and
scores. No external model, texture, recording, score or dependency is added.
Its four documentation figures are complete, unretouched game captures
converted losslessly to WebP, with identical decoded RGBA pixels and dimensions.
The two preceding-material figures replay that shader on matching game geometry.

The [memorial return recovery](gallery-return.md) is original camera code and
reuses the existing credited character, gallery, materials, recordings and
scores. No external model, bitmap, recording, score or dependency is added.
Its two documentation figures are complete, unretouched game captures
converted losslessly to WebP; decoded RGBA pixels and dimensions match their
source captures. The touch figure uses Low quality; the turn figure uses High.

The [gallery camera-path repair](gallery-motion.md) reuses the existing
credited character, wheel, stone/bronze materials, environment, recordings and
scores. Its casting envelopes, terrain-sight and pose changes are original
project code. No external model, bitmap, recording, score or dependency is
added. Its five documentation images are complete game captures converted
losslessly; decoded pixels and dimensions match their source captures.

The [surface-swimming and sounding-float revision](surface-swimmer.md) reuses
the existing credited character, world, bronze/gold materials, recordings and
scores. No external model, bitmap, audio or dependency is added. Its six
documentation images are complete game captures converted losslessly; the
before image records the previously published surface obstruction.

The [submerged explorer camera](submerged-camera.md) reuses the existing credited
character, gallery materials, environment, recordings and scores. Its shell
camera metadata and repositioned guide lamp are project-authored code. No
external model, bitmap, audio or dependency is added. Its six documentation
images are complete, unretouched game captures with lossless WebP conversion.

The [submerged gallery stonework](sunken-gallery-stonework.md) uses original
project construction in `src/sunken-gallery-masonry.js` and
`src/sunken-gallery.js`, reusing the existing credited stone maps and procedural
bronze. No external model, texture, recording, score or dependency is added.
Its seven documentation images are lossless conversions of complete browser
captures; decoded RGBA pixels and dimensions match the source images. The
native portrait capture is 540 × 900; the others are 1280 × 800. One image
intentionally records the unresolved colonnade camera squeeze.

The [wind bearing support repair](wind-bearing-support.md) changes original
project-authored construction code with the existing credited character,
machinery, materials, environment and audio. No external asset or dependency
is added. Its two documentation figures are complete 1280 × 800 game captures
copied byte-for-byte from the previous and corrected first-frame contact
observers, framed relative to the wheel.

The [cloud-terrace pavements](sky-court-paving.md) use original project-authored
pattern and planting code with the existing credited terrain maps, ruins,
explorer, lighting and audio. No external model, texture, recording, score or
dependency is added. The three documentation figures are complete 1280 × 800
game captures copied byte-for-byte from the baseline arrival and final High
arrival and middle-court observers. The geometric inlays are fictional designs.

The [surviving desert court walls](desert-court-massing.md) use original
project-authored planning and masonry code with the existing credited sandstone
maps, architecture and environment. No external model, texture, recording,
score or dependency is added. The three complete 1280 × 800 figures are direct
game captures copied byte-for-byte from matched High observer views and a
normal High follow-camera view beside the paired windows.

The [palm distance-coverage revision](palm-crown-coverage.md) changes original
project-authored leaflet geometry and retains the existing credited bark,
frond design, environment, character and audio. It adds no external model,
texture, recording, score or dependency. Its two documentation figures are
direct game captures copied byte-for-byte from the complete 1280 × 800
controlled High views.

The [desert sandstone outcrops](desert-outcrops.md) use original project-authored
geometry, placement, camera and material code. They borrow the existing credited
sandstone maps from the terrain and retain the existing palm, ruin, explorer
and audio assets. No external asset or dependency is added. The two
documentation figures are unretouched game captures copied byte-for-byte
from their complete 1280 × 800 High originals.

The [clear and clouded quartz pass](quartz-depth.md) uses original mineral
material code with the existing credited cavern geometry, stone maps,
explorer and sound assets. It adds no external model, texture, recording,
score or dependency. Its two documentation figures are direct, unretouched
1280 × 800 game captures copied byte-for-byte from the paired High views.

The [cavern fresco records](cavern-frescoes.md) use an original eight-story
painting atlas generated with the built-in image generation tool. The
[exact prompt](art-prompts.md#cavern-fresco-atlas) and
[provenance record](../asset-sources/cavern-records/sources.json) retain its
story order, source/delivery hashes and reproducible packing command. Every
selected source pixel survives packing; copied edge columns and gutters fill the common
cell dimensions without resampling. These paintings depict a fictional cavern
culture and are not historical records or scans. Existing credited limestone,
normal/roughness maps, character, lighting and audio remain in use. The optional
generated sources are ignored; the playable texture and provenance are tracked.

The [monastery roof lining](monastery-roof-timber.md) uses original material,
geometry and camera integration code with the existing credited timber,
slate and snow maps. It adds no external asset or dependency. Its five
documentation images are lossless exports of actual game captures, with
matching decoded pixels and dimensions.

The [mechanism reach repair](mechanism-reach.md) uses original interaction code
and the existing credited game assets. Its two documentation images are native
game captures exported as lossless WebP, with matching dimensions and decoded
pixels. This repair adds no external model, texture, audio or dependency.

The [eight painted monastery halls](monastery-sanctuaries.md) use original
project-authored architecture, camera cells and material code. Their one new
fresco atlas was generated with the built-in image generation tool. The
[exact prompt](art-prompts.md#monastery-fresco-atlas) and
[provenance record](../asset-sources/monastery-records/sources.json) preserve its
story order, source/delivery hashes and deterministic packing command. All
eight painted regions retain their generated pixels, with copied edge gutters
and lossless WebP encoding. The paintings depict a fictional mountain culture;
they are not historical records. Six documentation figures are lossless exports
of actual game captures, with matching decoded pixels and dimensions. Existing
credited plaster, timber, slate,
snow, stone, character and audio remain in use.

The [explorer first-view contact repair](explorer-arrival.md) uses original
loading and pose-initialization code with the existing credited explorer and
terrain. It adds no external model, texture, audio or dependency. The two
documentation comparisons are actual browser captures, converted losslessly
to WebP with identical decoded pixels and dimensions.

The [jungle forest-floor revision](jungle-forest-floor.md) adds original terrain,
movement and chart code using the existing credited ground materials, Island
Tree delivery models and explorer. It adds no external model, texture, audio or
dependency.
Its three intentional documentation images are actual diagnostic browser
captures, converted losslessly to WebP with identical decoded pixels and
dimensions. The preceding and revised flank images have different endpoints,
poses and cameras after the same outward controller input.

The [jungle trunk contact](jungle-trunk-contact.md) adds original collision,
indexed-ray and arrival-restoration code using the existing credited Island
Tree 01 and Island Tree 02 delivery models. Their geometry and textures retain
the attribution below.

The [guardian sole-contact repair](guardian-ground-contact.md) uses original
pose, foot-geometry fitting and boot-binding code with the existing guardian
materials. No external model, texture, audio or dependency is added. Its
four documentation comparisons use actual diagnostic browser captures,
converted losslessly to WebP with identical decoded pixels and dimensions.

The [cloud-island outlines](sky-island-outlines.md) use original heightfield,
movement and chart code, with the existing credited terrain maps, plants and
character. No external asset, audio or dependency is added. Four intentional
documentation images are actual browser captures converted losslessly to WebP;
decoded pixels and dimensions match their sources.

The [swimmer clearance revision](water-ripples.md#swimmer-clearance) uses original
controller and character-pose code. It adds no external model, texture, recording,
music or dependency. Existing character and coastal masonry attribution below
continues to apply. Its four documentation images are actual browser captures;
lossless WebP exports preserve decoded pixels and dimensions. The comparison
uses prepared progress and the follow camera; the revised player moves 10 cm
away from the pillar during recovery. The touch image uses the built release's
native controls, with the pause dialog hidden for the photograph.

The [water ripple revision](water-ripples.md) uses original wave-vector and
pixel-averaging code in `src/water-ripples.js`. It adds no external texture,
model, recording or dependency. The updated comparison and review images are actual
browser captures; their lossless exports preserve decoded pixels and dimensions.

The [coastal horizon](coastal-horizon.md) uses original island heightfields and
shading in `src/coastal-horizon.js`, reusing the existing credited coastal cliff
texture and water shader. No external asset or dependency was added.
The three documentation images are actual browser captures; their lossless
exports preserve the exact decoded pixels and dimensions.

The [coastal marine sky](coastal-atmosphere.md) adds original procedural cloud
code in `src/coastal-sky.js` over the existing Three.js daylight sky. Three.js
attribution below continues to apply. No external asset or dependency was added.
The two documentation images are actual browser captures, exported losslessly
with identical decoded pixels and dimensions.

The [coastal furnishing contact repair](coastal-raised-contact.md) uses original
controller and character-pose code. It adds no external model, texture, recording,
music or dependency. Existing character, furniture and palace material attribution
below continues to apply. Three intentional documentation images are actual
browser captures; their lossless WebP exports preserve exact decoded pixels and
dimensions.

The [coastal hall furnishings](coastal-furnishings.md) use original authored
plans, vessels, furniture, fittings and placement code in
`src/palace-furnishing-art.js` and `src/palace-furnishings.js`. Existing palace,
monastery-wood and forge-metal material attribution below applies. Paper,
rope and part tints use original material colors. Four intentional documentation
images are actual browser captures; lossless WebP preserves their decoded
pixels and dimensions. No external asset or dependency was added.

The [coastal side arcades](coastal-arcades.md) use original authored profiles,
closed stone outlines, recessed backing and frieze placement in
`src/palace-arcades.js`. The physical assembly helper retains the actual
existing dressed arches and new closed pieces. Existing palace stone and
plaster materials, character art and environmental attribution below apply.
Four intentional documentation images are actual browser captures, with
lossless WebP files preserving exact decoded RGBA pixels and dimensions.
No external model, texture, dependency, recording or music was added.

The [coastal ground cover](coastal-groundcover.md) uses original folded leaves,
stems, attached seed/flower heads and vertex colors in
`src/coastal-groundcover.js`. Root fitting and instance detail transitions reuse
the existing project helpers. No external model, texture, dependency, recording
or music was added. Five intentional documentation images are actual game
captures; their lossless WebP files preserve exact decoded RGBA pixels and
dimensions. Existing character, palace and environment attribution below
continues to apply.

The [coastal court floors](coastal-floors.md) use original authored profiles
and shader motifs in `src/coastal-floor-plan.js`, `src/coastal-material.js`
and `src/terrain-material.js`. Their measured designs use the existing
hydraulic capacities. They reuse the credited palace stone and mosaic maps;
no external asset, dependency, recording or music was added. Four intentional
documentation images are actual browser captures. Their lossless WebP files
preserve exact decoded RGBA pixels and dimensions. Existing character,
architecture and environmental attribution below applies.

The [coastal follow-camera framing](coastal-camera-framing.md) adapts the
project's original nearby-view search in `src/camera-follow.js`. Its comparison
captures use the existing attributed character, palace and environmental art.
No external asset or dependency was added.

The [coastal palace courts](palace-courts.md) use original closed roof-cell,
side-room, doorway, shore-window and column-clearance code in
`src/palace-court-plan.js`, `src/palace-courts.js` and `src/palace-architecture.js`.
The carved measures use the existing hydraulic trial capacities. Existing
palace materials, stone construction, bird art and character attribution below
apply. No external asset or dependency was added in this pass.

The [coastal chamber vaults](coastal-vaults.md) use original closed-cell roof,
façade, opening and mounting code in `src/coastal-vaults.js`, the existing stone
generator and credited palace materials. The walking-camera repair adapts the
existing collision and body-framing code. Six documentation images are actual
game captures encoded as lossless WebP, with decoded pixel/dimension parity
against their PNG sources; elevated inspection cameras are identified in the
notes. No external asset or dependency was added. Existing character,
environmental and audio attribution below applies.

The [coastal foundation clearance](coastal-masonry.md) uses the existing finite
field-station solids and an original closed-component render observer. Four
documentation images are actual High game captures encoded as lossless WebP,
with decoded pixel and dimension parity checked against their PNG sources.
The lateral foundation views use inspection cameras identified in the notes.
No external model, texture, recording, score or dependency was added; existing
character, palace material and audio credits below apply.

The [coastal hydraulic wall records](coastal-wall-records.md) use original
closed-panel, vessel, channel and motif code in `src/coastal-wall-art.js`, the
existing dressed-stone and closed-vault generators, and the credited palace
materials. Four documentation images are actual game captures encoded as
lossless WebP, with decoded pixels and dimensions checked against their PNG
sources. No external model, texture, recording, score or dependency was added.
Existing character, environmental and audio attribution below applies.

The [distinct jungle temple profiles](temple-profiles.md) use original authored
layouts and construction in `src/temple-crown-support.js`, existing chamfered
stone, closed-vault and botanical generators, and the credited temple maps.
Six lossless documentation images are actual game captures, with elevated
inspection cameras identified in the notes. No external asset or dependency
was added; existing environmental and character attribution applies.

The [jungle temple crown bearing repair](temple-crown-bearings.md) uses original
closed-core and stele construction in `src/temple-crown-support.js`, existing
chamfered stone and botanical generators, and the credited temple materials.
Three lossless documentation images are actual game captures; the elevated
construction cameras are identified in the notes. No external asset or
dependency was added. Existing environmental and character credits apply.

The [jungle gateway crowns](jungle-gate-crowns.md) use original profile and
construction code in `src/jungle-gate-crowns.js`, the existing chamfered stone,
botanical relief and closed-vault generators, and the credited temple maps.
No external model, texture, recording, score or dependency was added. Six
documentation images are actual game captures encoded losslessly as WebP;
decoded pixels and dimensions match their source PNGs. Existing character,
environmental and audio attribution below continues to apply.

The [jungle keeper shrines](keeper-shrines.md) use original closed-panel,
foundation, post and crest code in `src/keeper-shrine-art.js`, the existing
stone-block and carved-sign generators, and the credited temple materials.
The inscription atlas reuses the original covenant text and adds their titles.
No external model, texture, recording, score or dependency was added. The
documentation images are actual game captures encoded losslessly as WebP,
with decoded pixel and dimension parity checked against their source PNGs.
The eight court comparison states match the earlier player, camera and look.
Existing character and environmental credits below continue to apply.

The [bank contact-shadow repair](bank-contact-shadows.md) uses original contact
fitting and rendering code. It adds no external asset or dependency and retains
the existing character and environment credits below. Its comparison images
swap only the preceding contact fitter in the current scene; intentional
published captures use lossless WebP with decoded-pixel parity checks.

The [boot shape and bank footing](boot-grounding.md) adapt the existing credited
MakeHuman `shoes04` weights in `scripts/build-explorer.mjs` and rebuild the
delivered `public/assets/characters/vesper.glb`. The stiff sole uses the foot and
toe joints; original ankle transfer weights return above it. Existing geometry,
texture bytes, bind poses and animation rotations are preserved. Locomotion hip
height is refitted to the revised soles, retaining the donor's running flight.
The original character, clothing, generated fabric and Mixamo animation credits
below still apply. No external asset or dependency was added. Its comparison
images reconstruct the preceding character and grounding functions in the
current scene; all documentation images are actual game captures converted
losslessly to WebP with decoded pixels checked against their source PNGs.

The [shared rendered-floor support](rendered-terrain-support.md) uses original
terrain-query, character-pose and movement code, extending the project's existing
triangle sampler. No external model, texture, recording, score or dependency
was added. Its documentation images are actual browser captures converted
losslessly to WebP, with decoded pixels checked against their PNG sources.
The preceding-floor comparison reconstructs the preceding terrain support
profile; release images temporarily hide the pause panel during capture.
Existing scene, material and character credits below apply.

The [solar camera contact pass](solar-camera-contact.md) uses original code in
`src/camera-follow.js`, `src/game.js` and `src/solar-chambers.js`. Coordinate
marks reuse the project's existing `src/terrain-inlay.js` and their preceding
bronze colour/material. No external model, texture, recording, score or
dependency was added. Documentation images are actual browser captures,
converted losslessly to WebP with decoded pixels checked against their PNG
sources. The camera comparison runs preceding camera functions with the current
scene and wheel bounds. Existing scene and character credits apply.

The [solar handwheel camera bounds](solar-wheel-camera.md) are original code in
`src/solar-mounts.js` and `src/solar-chambers.js`, around the existing original
handwheel geometry and credited bronze material. No new rendered asset,
recording, score or dependency was added. The documentation images are actual
browser captures converted losslessly to WebP; existing scene and character
credits apply. The comparison omits the new camera bounds in the current runtime.
The accompanying saved-look repair in `src/game.js` is original camera-state code.

The [desert skyline crowns](desert-skyline-crowns.md) use original procedural
geometry in `src/desert-crowns.js`, the project's stone-block and carved solar
panel generators, and the existing credited sandstone maps and aged bronze
material. No external model, texture, recording, score or dependency was added.
Documentation images are actual browser game captures converted losslessly to
WebP; the matched construction comparisons rebuild the preceding arcades in
the current development runtime. Existing scene and character credits apply.

The [gallery walking camera repair](gallery-body-camera.md) uses original
framing code in `src/camera-body-frame.js` and `src/camera-follow.js`. Its
independent posed-surface observer is original verification code. No external
asset, recording, score or dependency was added. The four documentation images
are actual browser game captures, converted losslessly to WebP with identical
decoded RGBA pixels and dimensions; two are development-camera comparisons and
two are native release keyboard/touch views. Existing scene and character
credits below continue to apply.

The [joined monastery enclosures and galleries](monastery-enclosures.md) extend
original code in `src/monastery-gardens.js` and
`src/monastery-garden-layout.js`, using the existing credited monastery stone,
wood, plaster, slate and snow maps. The edge repair in `src/monastery-roof.js`
changes UVs and normals while preserving the roof surfaces. No external asset,
recording, music or dependency was added. Documentation images are actual game
captures converted losslessly to WebP, with decoded RGBA identity checked.

The [monastery gardens](monastery-gardens.md) use original map authoring and
procedural construction in `src/monastery-garden-layout.js` and
`src/monastery-gardens.js`. They reuse the credited monastery stone, wood,
white plaster and snow maps, the project's dressed blocks and existing
patinated bronze material. No external model, texture, recording, music or
dependency was added. Documentation images are lossless conversions of actual
game captures, with decoded RGBA identity checked before publication.

The [winter ground cover](winter-groundcover.md) uses original geometry and wind
code in `src/snow-groundcover.js`, adapting the project's folded leaves from
`src/sky-meadow.js`. Colour gradients place frost on the leaf mesh. No external
model, texture, recording, music or dependency was added. Its documentation
images are actual game captures converted losslessly to WebP, with decoded
RGBA identity checked before publication.

The [alpine peak and snow-edge refinement](alpine-shape.md) is original
procedural geometry and shader code in `src/snow-mountains.js` and
`src/alpine-material.js`. It reuses the credited Rock Boulder Dry colour and
normal maps. No external model, texture, recording, music or dependency was
added. Its documentation images are lossless conversions of actual game
captures, with decoded RGBA identity checked before publication.

The [alpine gullies and exposed rock](alpine-gullies.md) use original procedural
geometry and material code in `src/snow-mountains.js`, `src/alpine-shader.js`,
`src/alpine-material.js` and `src/alpine-foreland.js`. They reuse the credited
Rock Boulder Dry colour and normal maps, with no new external asset, recording,
music or dependency. The four documentation images are lossless conversions
of actual game captures with identical decoded RGBA pixels and dimensions.

The [alpine rock variation](alpine-rock-variation.md) is original shader code in
`src/alpine-material.js`. It reuses the credited Rock Boulder Dry colour and
normal maps; no external asset, recording, music or dependency was added.
Its verification texture is generated in memory by the browser helper and is
not a delivery asset. Documentation witnesses are lossless conversions of
actual game captures, with decoded RGBA identity checked before publication.

The [cloud counterweight chamber](sky-counterweights.md) uses original geometry
in `src/counterweight-art.js` (originally `src/sky-counterweight-art.js`), the
existing fitted-stone generator, wind reliefs and patina shaders, and the already
credited rock and temple maps.
No external asset, recording, music or dependency was added. Its documentation
images are actual game captures converted losslessly to WebP, with decoded
pixel identity verified.

The [cloud-bank shoulders](sky-bank-shoulders.md) use original heightfield code
in `src/sky-banks.js`, the existing sky erosion and the already credited rock/soil
maps and alpine plants. No external asset, recording or dependency was added.
Their documentation images are actual game captures converted losslessly to
WebP, with decoded pixel identity verified.

The [cloud-terrace meadow](sky-meadow.md) uses original procedural geometry,
vertex colors and wind shader code in `src/sky-meadow.js`. Its bunchgrasses,
seed heads and cushion plants require no external model, texture, recording or
dependency. The documentation images are lossless WebP conversions of actual
game captures, with decoded pixel identity verified.

The [volcanic slag pools](lava-shores.md) use original shoreline profiles and
shader code in `src/hydrology.js` and `src/lava-surface.js`. Their basalt maps
reuse the existing credited CC0 forge-rock assets. No new external asset or
dependency was introduced. The documentation images are actual browser
captures converted losslessly to WebP, with decoded pixel identity verified.

The [regional chamber walls](chamber-walls.md) are original procedural geometry
in `src/chamber-walls.js`, using existing credited palace plaster, stone and
forge maps, the project bronze shader and original shell relief geometry.
No external asset or dependency was added. Their documentation images are
actual browser captures converted losslessly to WebP, with decoded pixel
identity checked against the originals.

The [guardian shoulder castings and surface weathering](guardian-surfaces.md)
are original procedural geometry and shader code in `src/guardian-surfaces.js`,
integrated with the existing original guardian kit. They reuse the credited
Temple stone maps. No external art, audio, dependency or generated bitmap was
added. Documentation images are WebP conversions of actual browser captures;
the matched close-ups use the development material gallery.

The [nearby mountain banks](snow-banks.md) are original procedural geometry and
shading in `src/snow-geology.js` and `src/snow-terrain-material.js`. They reuse
the credited Snow 01, Monastery Stone Floor and Rock Boulder Dry textures.
The snow-dusted boulders reuse Rock Moss Set 01 geometry/maps with an original
chapter-specific material; no external asset or dependency was added. The
comparison images are WebP conversions of actual browser captures.

The revised [alpine ranges](alpine-range.md) use original procedural geometry in
`src/snow-mountains.js` and the original rock/snow shader in
`src/alpine-material.js`. They reuse the credited Rock Boulder Dry color and
normal maps. The objective panel is original CSS. Documentation images are
WebP conversions of actual browser captures; no external art, audio or new
dependency was added.

The quarry framing helper in `src/cleft-camera.js` is original project code
using the existing camera collision and smoothing system. Its documentation
images are lossless conversions of actual game captures. No external art,
audio or dependency was added. See [camera comparisons and checks](quarry-camera.md).

The desert daylight calibration in `src/atmosphere.js` uses Three.js's existing
Sky and reflection-capture code with original project lighting settings. Its
comparison images are lossless conversions of actual game canvases. No external
art, recording, music or dependency was added. See
[daylight comparisons and verification](desert-daylight.md).

The quarry depth helper in `src/quarry-depth.js` is original project code using
Three.js's existing depth material and the survey house's existing geometry
buffers. No external art, audio or dependency was added. Its documentation
image is a lossless conversion of the actual game canvas. See
[quarry rendering comparisons and measurements](quarry-rendering.md).

The ruined survey house in `src/cleft-masonry.js` is original project geometry:
its stepped buttresses, broken galleries, uneven courses, recesses and floor
sockets reuse the existing sandstone maps and original solar relief/arch
helpers. Its local materials preserve those shaders with vertex color variation.
No external model, image, recording, music or dependency was added. See
[quarry masonry comparisons and verification](cleft-masonry.md).

The rounded lower desert slopes in `src/desert-geology.js` are original
procedural project code. They reuse the existing credited sand and sandstone
maps, with no new external model, image, recording, music or dependency. See
[slope comparisons and verification](desert-transitions.md).

The directional-shadow calibration, quality sizing and stabilized projection
in `src/sun-shadows.js` are original project code using Three.js's existing
shadow renderer. No external art, audio or dependency was added. See
[shadow comparisons and measurements](sun-shadows.md).

The animated boot contact grids and soft ambient-shading shader in
`src/explorer-contact.js` are original project code. They sample the existing
credited explorer mesh and use no new external model, image, recording, music
or dependency. See [contact comparisons and verification](explorer-contact.md).

The date-palm crown, folded leaflets, tapered stems, trunk scars and anchored
wind in `src/palm-fronds.js` and `src/desert-palms.js` are original project code.
They reuse the existing credited bark maps. The botanical reference was
[Patti J. Anderson's Phoenix dactylifera identification page](https://idtools.org/palm_id/index.cfm?entityID=3227&packageID=1109);
its photographs were inspected and are not bundled or redistributed. No new
external image, model, audio or dependency was added. See
[palm comparisons and verification](palm-fronds.md).

The fitted spillway masonry, wet-stone treatment, upper channels, falling-water
streaks, impact foam and spray in `src/spillway-art.js`,
`src/waterfall-material.js` and `src/waterfall-effects.js` are original project
code. They reuse the existing chapter stone textures, waterfall recording and
chapter scores. No external image, model, audio or dependency was added. See
[spillway comparisons and checks](waterfall-spillways.md). The later [supplied cascade construction](supplied-cascades.md)
adds original header reservoirs, regional crowns, bronze risers and open nozzles
in `src/cascade-header.js`, plus a separate lit three-channel water material.
It reuses the same credited stone maps and recording, the project bronze shader
and hydraulic jet material; no external asset or dependency was added.
The [receiving-pool shoreline correction](receiving-shores.md) is original
hydrology code using the same terrain, stone, recordings and chapter scores.
Its documentation images are converted browser captures.

The revised jungle leaf cards and one-time cluster atlas bake are original
project code in `scripts/preserve-canopy.mjs`, `scripts/rebuild-tree-leaves.mjs`
and `src/leaf-*.js`. They derive from the credited
[Island Tree 01](https://polyhaven.com/a/island_tree_01) and
[Island Tree 02](https://polyhaven.com/a/island_tree_02) assets by Rico Cilliers
and Rob Tuytel, distributed by Poly Haven under CC0. The shared, unmodified
1K leaf alpha mask is delivered as `textures/island-tree-leaves-alpha.png`.
[Provenance](../asset-sources/tree-leaves/sources.json) and the
[license record](../asset-sources/tree-leaves/LICENSE.md) retain source URLs,
hashes and derivation details. See [leaf comparisons and costs](jungle-leaves.md).

The later [bark repair](jungle-bark.md) derives reduced trunks from the same
CC0 original meshes. It preserves UV chart boundaries and atlas coverage, with
9,931 trunk triangles for Tree 01 and 5,836 for Tree 02 in every distance tier.
Leaf/branch geometry, all texture images and normalization metadata retain
their previous values. [Bark provenance](../asset-sources/tree-bark/sources.json)
and its [license record](../asset-sources/tree-bark/LICENSE.md) retain input and
delivery hashes and the source coverage validation fixture.

The [court terrain repair](court-terrain.md) is original heightfield code in
`src/court-terrain.js`. It grades overlapping pads while retaining working
floors and complete basin footprints. It reuses the existing regional terrain
meshes, textures, foundation code, recordings and chapter scores. No external
asset or dependency was added.

The outer jungle bank and deterministic planting in `src/jungle-fringe.js` are
original project code. They reuse the existing credited Island Tree 01 and
Island Tree 02 tiers, forest ground textures, canopy wind and distance fades.
No external asset or dependency was added. See [forest boundary comparisons
and verification](jungle-fringe.md).

The guardian watch routes, footing checks and patrol state in
`src/guardian-patrols.js` and `src/encounters.js` are original project code.
They reuse the existing guardian geometry, planted-foot animation, original
footfall synthesis and adaptive chapter scores. No new external asset or
dependency was added. See [patrol behavior and verification](guardian-patrols.md).

The Courier Road's cable ferry, landings, stair gaps, controls, signs, map and
letters are original project work in `src/courier-*.js`. They reuse the existing
cloud-city rock maps, Wood Planks by Amal Kumar (Poly Haven, CC0), and the
project's bronze material. Positional wind and rope voices and the quiet sky
crossing score use the existing original synthesis. No external image, model,
recording or dependency was added. See [Courier Road notes](courier-road.md).

Its later timber framing, grooved pulleys, fitted paving, rigging, woven sail
shader, bird motif and shared labels are original code-native artwork in
`src/courier-construction.js` and `src/courier-sail.js`. They reuse the same
credited maps and original bridge stone, timber, rope and patinated-metal
materials. [Construction comparisons](courier-construction.md) document the
rendered changes. No external texture, model or audio asset was added.

The cloud-city crosswind envelopes, balance-arm pose, striped cloth geometry
and woven-cloth shader in `src/sky-gusts.js`, `src/sky-balance.js` and
`src/sky-streamers.js` are original project work. They reuse the existing bridge
geometry, explorer rig and original wind synthesis. The quieter crossing
arrangement retains the existing original sky harmony. No external image,
model, recording, music file or dependency was added. See
[crosswind behavior and verification](sky-crosswinds.md).

The Cartographer’s Orrery’s stone crowns, bearing tracks, rollers, piers, chart,
bridge, engraved labels and map are original project work in `src/orbit-vault.js`
and `src/orbit-map.js`. They reuse the existing stone maps and project bronze
shader. Moving machinery uses the existing original machine synthesis; no new
external assets, recordings or dependencies were introduced.
[Orrery notes](cartographers-orrery.md) record the behavior and verification.

The later bearing pedestals, two-hand wheel grips, gauges, hinged return leaves,
bridge ribs and gear housings are original project geometry in
`src/orbit-bearing-art.js` and `src/orbit-bridge.js`. The actions use the existing
explorer rig and calibrated cylinder-grip solver; machinery uses the existing
original synthesis. [Operation notes](orrery-operation.md) record the changes and
their verification. No new external asset or dependency was introduced.

The surrounding court’s fitted paving, retaining courses, support girders,
column arrangement and caged lamps are original project geometry in
`src/orbit-court-art.js`; block tint and material clones are in
`src/orbit-materials.js`. The columns and arches reuse the original palace
geometry generators. These use the already bundled Worn Rock Natural 01 maps
by Dimitrios Savva and Rob Tuytel and Marble Rock 02 maps by Amal Kumar, both
from Poly Haven and credited below. The lamps reuse the existing fire shader
and PagDev’s Fireplace Sound loop recording, also credited below. No external
asset or dependency was added. See [court artwork notes](orrery-court-art.md).

The Cinder Relay's six pressure pistons, galleries, valve wheels, pipe routes,
return lift, dispatch ledger, signs, map and recovered record are original
project geometry, code and writing in `src/pressure-*.js`. They reuse the existing
credited forge stone maps, original forge steam and fire shaders, and existing
machine/steam synthesis and fire recording. The volcanic score retains its
original lifting arrangement. No external image, model, recording or music files
were added. See [the relay notes](cinder-relay.md).

The relay's revised pressure housings, rams, panel decks, gauges, lift rollers,
cable drive, canopy, tablets and refuge cargo in `src/pressure-art.js` are
original project geometry. `src/pressure-materials.js` adds original wear,
machining and fractured-slag shaders. These reuse the already bundled Rock Face
03, Rusty Metal 04 and Volcanic Rock Tiles maps credited below. No new external
models, images or sounds were added. See [the foundry art comparison](cinder-relay-art.md).

The relay valve interaction in `src/pressure-motion.js`, its grip fittings and
revised spindle supports are original project code and geometry. The action
reuses the existing cylinder-grip solver, delivered explorer rig and original
mechanical synthesis. No external assets were added. See
[valve interaction notes](cinder-relay-hands.md).

The return-car and landing lever artwork in `src/pressure-lever-art.js` is
original project geometry. Its action extends `src/pressure-motion.js` and
reuses the existing explorer rig, calibrated hand solver, credited forge
materials and original mechanical synthesis. No external assets were added.
See [lift-control notes](cinder-relay-levers.md).

The relay's arched trusses, bearing plates, web braces and rivets in
`src/pressure-frame-art.js` are original project geometry. They reuse the
original closed gantry construction in `src/forge-furnace-art.js` and the
existing relay iron and bronze materials. No external model, image, recording,
music or dependency was added. See [the crown comparison](cinder-relay-crown.md).

The [relay furnishing clearance](relay-furniture-clearance.md) adds original
camera bounds, body margins and arrival handling around the existing chests,
tablet and cargo. It adds no external asset or new rendered artwork. Comparison
images are direct game captures; the credited relay materials remain unchanged.

The [relay furnishing landing pass](relay-furniture-landings.md) derives body
contact and foot support from those existing rendered pieces, and adds finite
contact beneath the dispatch canopy. Its geometry queries and save handling are
original project code. No external art, recording,
music, font or dependency was added; the illustrations are direct game captures.

The regional bird geometry, plumage shader and perch animation in
`src/bird-geometry.js` and `src/birds.js` are original project code. They add no
external model, texture or audio files and reuse the bird recording by isaiah658
credited below. The four habitat variants are fictional, stylized birds. See
[bird artwork and placement notes](bird-art.md).

The courtyard brazier supports, motif paths, basins, fittings, charcoal and metal
weathering in `src/brazier-geometry.js`, `src/brazier-materials.js` and
`src/braziers.js` are original project geometry and code. They reuse the chapter's
existing Rock Boulder Dry, Sandstone Cracks, Marble Rock 02 or Rock Face 03 maps,
credited below, along with the existing project flame/particle shaders and local
fire recording. No new external assets were added. See [brazier notes](brazier-art.md).

The scattered-rock grounding uses original placement code in `src/stone-grounding.js`
and `src/nature-rocks.js`. It reuses the existing six Rock Moss Set 01 scans by
Kless Gyzen, credited below, and changes no model, texture or recording files.
The desert retains its existing geometry derivative and terrain materials through
the shared fitting functions. See [grounding comparisons](rock-grounding.md).

The base-camp fire ring, timber, charcoal, supply chest, rolled bedding, straps,
stitching, kettle and fire/particle shaders are original project geometry and code
in `src/camp-*.js` and `src/camps.js`. They reuse the already bundled Wood Planks,
Bark Brown 01 and Rock Boulder Dry maps credited below. The campfire retains the
existing local fire recording and positional-audio path; no new external images,
models or audio were added. See [camp artwork notes](camp-art.md).

The Surveyor’s Cleft, its masonry facade, bronze handholds, stone foot supports,
belay anchors, inclined return line, measuring reliefs and survey desk are
original procedural geometry in `src/cleft-art.js`. They reuse the existing
credited desert stone maps and the original carved-panel generator. The route,
record, elevation map and climbing poses are original code and writing. Its
positioned draft, rope noise, grip effects and adaptive desert score use the
existing original synthesized audio. No new external assets or recordings were
introduced. See [the climb notes](surveyors-cleft.md).

The shoulder camera, precise hit queries, reticle, touch look controls and pitched sidearm pose are original code changes. They reuse the existing credited explorer asset, original sidearm and guardian geometry, and original synthesized effects. No new external models, textures, recordings or generated artwork were introduced. See [shoulder aiming notes](shoulder-aiming.md).

The five jungle flame shrines in `src/jungle-shrines.js` are original code-authored geometry: chamfered masonry, botanical reliefs, stepped crowns, open fluted bowls, rings, fuel and sparks. They reuse the original temple geometry and its existing credited material maps; bronze patina and sparks are procedural shaders. The existing credited `fire.ogg` remains their sound source. No new external assets or recordings were introduced. See [shrine art notes](jungle-shrines.md).

The jungle’s carried resin torch, bindings and wrapped head are original code-authored geometry in `src/torch.js`. Its hand pose reuses the calibrated cylinder grip; lighting and flame rendering reuse the original fire shader. Its positioned crackle uses the existing credited `fire.ogg` recording. No new external assets were introduced. See [torch relay notes](torch-relays.md).

The cloud-city gate walls, niche reveals, timber screens, hinge straps, pin barrels and wind crests are original code-authored assets in `src/sky-gate-art.js`. They reuse the existing credited rock, temple and monastery timber maps, the original fitted-stone generator and the wind machinery's bronze shader. No new external assets or recordings were added. See [sky gate art notes](sky-gate-art.md).

The cloud-city citadels, fitted polygonal stone geometry, trapezoidal portals, recessed niches and broken upper walls are original code-authored assets in `src/sky-masonry.js` and `src/sky-architecture.js`. They reuse the credited local rock and temple maps. The new perches reuse the existing bird models and recordings. No new external assets were added. See [citadel notes](sky-citadels.md).
The [tower and coping correction](citadel-supports.md) uses those same original
generators and credited materials; no external assets or recordings were added.

The cloud-city sky, three Andean-inspired ridge layers and drifting valley cloud
bank are original geometry and shaders in `src/cloud-city.js`. The revised
crests, gullies, fractured slopes and baked illumination in
`src/andean-geology.js` are also original project code. The ranges reuse the
existing credited rock color and normal maps. No new external image, model or
sound files were added. See [the atmosphere notes](cloud-city-atmosphere.md)
and [mountain relief comparisons](andean-ridges.md).

The wind-engine castings, collars, rotating grips, braces, supports, turbines, channel rules and inscriptions are original to this repository. Their detailed mechanical kit and dedicated cast/worn bronze shader are in `src/wind-art.js`. They reuse the existing credited rock maps and original procedural wind/mechanical sounds. No new external assets were added. See [wind engine notes](wind-engines.md) and [wind art notes](wind-art.md).

The hydraulic cisterns, handwheels, pipes, gauges, plaques and falling-water shader are original code-authored assets. They reuse the credited palace stone and mosaic maps, existing original patinated bronze and water materials, procedural mechanical sound and bundled stream recording. Their construction and source reuse are described in [hydraulic court notes](hydraulic-courts.md).

The coastal floor layouts, braided mosaics, floral medallions, slab shading and wetness code are also original to this repository. They reuse the existing palace stone and mosaic maps. [Coastal ground notes](coastal-ground.md) record the surface work and matching daylight changes.

## Generated artwork

The submerged memorial’s evacuation-boat relief is original generated artwork, created with the built-in image generation tool and converted into shallow geometry by `scripts/build-memorial-relief.mjs`. Its runtime asset is `public/assets/memorial/evacuation-relief.glb`; [the exact prompt](art-prompts.md#memorial-relief) and `asset-sources/memorial/sources.json` retain provenance. The surrounding vaulted masonry, frame, offerings, altar and suspended lamp are original geometry in `src/memorial-art.js`, reusing the credited palace stone maps and original bronze materials. No new audio assets were added. See [memorial art notes](memorial-art.md).

The generated campaign artwork is original to this project. It was created using the built-in image generation tool. Final local paths and generation prompts are in [art-prompts.md](art-prompts.md).

- `public/assets/verdant-temple.png` — cinematic expedition-screen key art.
- `public/assets/chapter-atlas.png` — eight painted chapter environments.
- `public/assets/jungle-panorama.png` — an environment-lighting texture for the jungle. The jungle and cloud city's visible skies now use real-time daylight shaders; the cloud city also captures its shader sky for environment lighting.

## Environment scans and PBR materials

The public repository includes runtime assets, source manifests, licenses and the original edited character artwork. References below to retained original downloads describe the local development workspace: those raw downloads and conversion intermediates are Git-ignored and can be restored with the asset scripts. They are not required to run the checked-in game.

These assets are published by Poly Haven under [CC0](https://polyhaven.com/license). Materials use local color, OpenGL normal, and roughness maps at the 1K and 2K resolutions recorded below. Static meshes use optimized, locally embedded GLB files.

| Asset                                                 | Source                                                      | Local asset                                  |
| ----------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------- |
| Forest Ground 04                                      | [Poly Haven](https://polyhaven.com/a/forest_ground_04)      | `textures/ground-*`                          |
| Forest Leaves 02 — Rob Tuytel                         | [Poly Haven](https://polyhaven.com/a/forest_leaves_02)      | `textures/forest-*` (2K)                     |
| Worn Rock Natural 01 — Dimitrios Savva and Rob Tuytel | [Poly Haven](https://polyhaven.com/a/worn_rock_natural_01)  | `textures/temple-*` (2K)                     |
| Sandstone Cracks — Rob Tuytel                         | [Poly Haven](https://polyhaven.com/a/sandstone_cracks)      | `textures/sandstone-*` (2K)                  |
| Sandstone Blocks 08 — Rob Tuytel                      | [Poly Haven](https://polyhaven.com/a/sandstone_blocks_08)   | `textures/sandstone-wall-*` (2K)             |
| Aerial Beach 01 — Rob Tuytel | [Poly Haven](https://polyhaven.com/a/aerial_beach_01) | `textures/desert-sand-*` (2K) |
| Wood Planks — Amal Kumar | [Poly Haven](https://polyhaven.com/a/wood_planks) | `textures/monastery-wood-*` (2K) |
| White Plaster 02 — Rob Tuytel | [Poly Haven](https://polyhaven.com/a/white_plaster_02) | `textures/monastery-plaster-*` (2K) |
| Roof Slates 02 — Rob Tuytel | [Poly Haven](https://polyhaven.com/a/roof_slates_02) | `textures/monastery-roof-*` (1K) |
| Marble Rock 02 — Amal Kumar | [Poly Haven](https://polyhaven.com/a/marble_rock_02) | `textures/palace-stone-*` (2K) |
| Blue Plaster Weathered — Amal Kumar | [Poly Haven](https://polyhaven.com/a/blue_plaster_weathered) | `textures/palace-plaster-*` (2K) |
| Marble Mosaic Tiles — Amal Kumar | [Poly Haven](https://polyhaven.com/a/marble_mosaic_tiles) | `textures/palace-mosaic-*` (2K) |
| Rock Face 03 — Dario Barresi, Rico Cilliers | [Poly Haven](https://polyhaven.com/a/rock_face_03) | `textures/forge-rock-*` (2K) |
| Rocks Ground 09 — Rob Tuytel | [Poly Haven](https://polyhaven.com/a/rocks_ground_09) | `textures/forge-ground-*` (2K) |
| Rusty Metal 04 — Amal Kumar | [Poly Haven](https://polyhaven.com/a/rusty_metal_04) | `textures/forge-metal-*` (2K, including metalness) |
| Volcanic Rock Tiles — Charlotte Baglioni | [Poly Haven](https://polyhaven.com/a/volcanic_rock_tiles) | `textures/forge-paving-*` (2K) |
| Rock Boulder Dry                                      | [Poly Haven](https://polyhaven.com/a/rock_boulder_dry)      | `textures/rock-*`                            |
| Monastery Stone Floor                                 | [Poly Haven](https://polyhaven.com/a/monastery_stone_floor) | `textures/stone-*`                           |
| Mossy Cobblestone                                     | [Poly Haven](https://polyhaven.com/a/mossy_cobblestone)     | `textures/moss-*`                            |
| Snow 01                                               | [Poly Haven](https://polyhaven.com/a/snow_01)               | `textures/snow-*`                            |
| Aerial Sand                                           | [Poly Haven](https://polyhaven.com/a/aerial_sand)           | `textures/sand-*`                            |
| Bark Brown 01                                         | [Poly Haven](https://polyhaven.com/a/bark_brown_01)         | `textures/bark-*`                            |
| Island Tree 02                                        | [Poly Haven](https://polyhaven.com/a/island_tree_02)        | `models/island_tree_02/{near,optimized,distant}.glb` |
| Island Tree 01                                        | [Poly Haven](https://polyhaven.com/a/island_tree_01)        | `models/island_tree_01/{near,optimized,distant}.glb` |
| Fir Tree 01                                           | [Poly Haven](https://polyhaven.com/a/fir_tree_01)           | `models/fir_tree_01/{near,optimized,distant}.glb`    |
| Fern 02                                               | [Poly Haven](https://polyhaven.com/a/fern_02)               | `models/fern_02/{optimized,distant}.glb`               |
| Shrub 01                                              | [Poly Haven](https://polyhaven.com/a/shrub_01)              | `models/shrub_01/{optimized,middle,distant}.glb`              |
| Rock Moss Set 01 — Kless Gyzen | [Poly Haven](https://polyhaven.com/a/rock_moss_set_01) | `models/rock_moss_set_01/optimized.glb`; desert geometry derivative `models/desert-stones.glb` |

Local paths above are relative to `public/assets/`. Unmodified model sources are retained under `asset-sources/models/`, outside the website's public directory.

The layered terrain also uses two unmodified 2K maps from [ambientCG Ground 037](https://ambientcg.com/view?id=Ground037): `textures/verdure-color.jpg` and `textures/verdure-normal.jpg`. These are covered by [ambientCG's CC0 license](https://docs.ambientcg.com/license/). `textures/moss-height.jpg` is the 1K displacement map for the existing Poly Haven Mossy Cobblestone material; it guides surface blending without changing collision geometry. The original archive, download metadata, URLs, and SHA-256 records are in `asset-sources/terrain-detail/`. Reproduce these files with `python3 scripts/download-terrain-detail.py`.

To reproduce model downloads and geometry optimization:

```sh
python3 scripts/download-assets.py
node scripts/optimize-assets.mjs
node scripts/optimize-tree.mjs
node scripts/build-vegetation-lods.mjs
python3 scripts/download-tree-leaves.py
node scripts/rebuild-tree-leaves.mjs
node scripts/rebuild-fir-sprigs.mjs
python3 scripts/download-forest-floor.py
python3 scripts/download-temple-stone.py
```

Mesh optimization uses glTF Transform and Meshoptimizer. The current shrub contains 21,598 triangles, the fern set 4,360, and the rock set 12,614. Their source assets contain 156,012, 6,232, and 63,127 triangles respectively. Increased foliage retention and shorter draw distances replace the earlier, overly sparse shrub and fern conversions.

The current distant tiers contain 12,702 triangles for Island Tree 01, 7,706 for Island Tree 02, and 8,057 for the combined fir specimens. Shrub middle/distant tiers contain 5,394/1,310 triangles; the distant fern set contains 2,428. The conversions reuse the same locally credited assets and textures. See [rendering workload notes](rendering-budget.md) for the conversion, crossfades, and measured limits.

The current broadleaf tiers are Island Tree 01 (122,960 near / 24,905 middle triangles) and Island Tree 02 (81,484 near / 15,915 middle triangles). Tree 01's source has 1,599,403 triangles. `preserve-canopy.mjs` fits full rectangular leaf cards; sampled tiers expand their area and use baked leaf clusters. The original mask defines their silhouettes. See [the reconstruction and geometry comparison](jungle-leaves.md). The jungle combines both species. Tree detail is selected per instance, preserving all tree placements when quality or distance changes.

Fir Tree 01 includes three tree specimens. Its source has 6,982,937 triangles.
The current [sprig reconstruction](fir-sprigs.md) contains 20,689 near / 14,373
middle / 8,057 distant triangles. Seven repeated source sprigs are projected
into the shared `textures/fir-sprigs-color.png` and `textures/fir-sprigs-normal.png`
atlases. These derivatives use the existing CC0 geometry, normals and color
texture; no additional asset source is introduced. All 3,158 sprigs remain in
the first two tiers, with a deterministic half retained in the distant tier.
All tiers use the small near-detail woody meshes to avoid broken trunk outlines.
`rebuild-fir-sprigs.mjs` replaces the older enlarged-needle conversion after the
other vegetation scripts run. Input/output hashes, the reference bounds and
license record are retained in `asset-sources/fir-sprigs/`.

The desert's three Aerial Beach 01 maps are unmodified 2K JPEGs totaling
1,826,595 bytes. Their shader adapts the tint and scale to the fictional desert.
`python3 scripts/download-desert-sand.py` reproduces them; source URLs, SHA-256
hashes and the CC0 license record are retained in `asset-sources/desert-sand/`.
The erosion, sediment shader, dunes and distant escarpment in `src/desert-*.js`
are original project code. The escarpment reuses the credited Sandstone Cracks
color map. No new sound recordings or music were added in this landscape pass.
See [desert landscape notes](desert-landscape.md).

The desert stone derivative retains the six simplified Rock Moss Set 01 meshes
and their transforms, omitting moss images, materials, UVs and tangents. Runtime
shading reuses the credited Sandstone Cracks maps. The terrain-seating code,
small chipped rubble shape and scatter material are original project code in
`src/desert-scatter*.js`. `node scripts/build-desert-stones.mjs` reproduces the
267,548-byte delivery GLB from the checked-in original; `asset-sources/desert-stones/`
retains its input/output hashes, source and CC0 license. No new external model,
bitmap, recording or music assets were downloaded for this pass.
See [stone scatter notes](desert-scatter.md).

The flooded palace uses nine unmodified 2K maps from Marble Rock 02, Blue Plaster Weathered, and Marble Mosaic Tiles, totaling 24,476,296 bytes. `python3 scripts/download-palace-materials.py` reproduces them and retains source metadata/hashes in `asset-sources/palace-materials/`. The fluted columns, arch stones, broken vaults, capital scrolls, shell carvings, and weathering shader are original project geometry/code. [Palace art notes](palace-art.md) include rendered evidence and verification.

The Himalayan monastery uses nine unmodified color, OpenGL normal, and roughness maps from Wood Planks, White Plaster 02, and Roof Slates 02, totaling 15,584,337 bytes. `python3 scripts/download-monastery-materials.py` reproduces these maps and records source metadata and hashes under `asset-sources/monastery-materials/`. Timber buildings, snow roof shells, bell profiles, geometric cloth motifs, and the alpine range are original project geometry/shaders. [Monastery art notes](monastery-art.md) record implementation and rendered evidence.

The [frozen stair](frozen-stair.md), its broken service gallery, ice locks, hauling
wheel, guide cables and signs are original geometry and writing in
`src/frozen-stair*.js`. They reuse those monastery materials and the existing
original hoist synthesis. No external assets, recordings or music were added.

The [eastern reflector](eastern-reflector.md), its timber back, metal plates,
service gallery, stone gantry, hauling tackle and signs are original project
geometry and writing in `src/eastern-reflector*.js`. They reuse existing local
sandstone and timber materials, project metal/rope materials and the original
hoist synthesis. No external assets, recordings, music or dependencies were added.

The [rain garden](rain-garden.md), its irrigation terrace, turnable channels,
stair, waterwheel, cargo lift and signs are original project geometry and code in
`src/rain-garden*.js`. They reuse the credited temple and timber materials,
existing project bronze/rope materials, the local waterfall recording and the
original hoist synthesis. Its flow surfaces reuse the project's spillway
shaders. No external assets or dependencies were added.

The garden's [construction artwork](rain-garden-construction.md), including
fitted paving, timber trusses and shingles, segmented wheel rims and buckets,
grooved pulley, mounted signs and carved control plinths, is original project
geometry in `src/rain-garden-art.js` and `src/rain-garden.js`. It reuses the
project's fitted-stone generator, temple/timber materials and worn bronze
shader. No new textures, external assets, recordings or dependencies were added.

The jungle sanctuary blocks, corbelled arcades and botanical relief panels are original procedural geometry in `src/temple-architecture.js`. Their material desaturates the sandstone scan and adds procedural damp staining and moss. The four-sided pier facings, backing stones, borders, decorative belts, tapered woody climbers and folded leaves in `src/temple-facings.js` are also original project geometry. Rain streaks, surface deposits, bark fibres and leaf/shadow movement are procedural shaders using the existing stone textures. [Temple facing notes](temple-facings.md) record the artwork, comparison and verification.

The jungle climbing-pier borders, backed masonry wings, corner bearings and
twenty closed botanical panels in `src/jungle-climbing-piers.js` are original
project geometry. They reuse the original temple carving generator and closed
chamber-plaque construction, with broader ridges and vertex shading for canopy
light. Their surfaces use the existing credited temple maps and procedural
damp/moss treatment. No new external assets or recordings were introduced.
See [jungle climbing pier notes](jungle-climbing-piers.md).

The tapered surrounds, closed tablets, solar disks, rings, bosses, rays and
bronze frieze marks in `src/desert-climbing-piers.js` are original project
geometry. They reuse the climbing system's credited local sandstone and
weathered bronze materials. `src/climbing-pier-geometry.js` shares the existing
dressed corner construction with the jungle piers. No external assets or
recordings were introduced. See [desert climbing pier notes](desert-climbing-piers.md).

The eighty arched monastery bays, closed whitewash backs, painted timber,
seated bronze wheels and lozenges, sill snow and backed stone construction in
`src/snow-climbing-piers.js` are original project geometry. They reuse the
existing credited monastery stone, timber, plaster and snow maps and original
weathered-bronze shader. Exact duplicate indexing retains the original triangle
attributes. No external assets, recordings or dependencies were added.
See [mountain climbing pier notes](snow-climbing-piers.md).

The forty arched tidal bays, fluted jambs, closed shell reliefs, paired bronze
waves, seated end bosses and backed stone construction in
`src/coastal-climbing-piers.js` are original project geometry. They reuse the
existing palace shell and arch-stone generators, credited palace stone/plaster
maps, palace weathering and original bronze shader. The shell fronts retain
their original attributes while gaining closed rims and backs. Exact duplicate
indexing in `src/climbing-pier-geometry.js` is shared with the mountain piers
without changing their artwork. No external assets, recordings or dependencies
were added. See [coastal climbing pier notes](coastal-climbing-piers.md).

The twenty chamfered forge shutters, folded heat baffles, straps, fasteners,
stepped lintels and backed basalt facing in `src/volcanic-climbing-piers.js`
are original project geometry. They reuse the existing credited forge rock
and metal maps and the original weathered-bronze shader. Exact vertex indexing
preserves their triangle attributes. No external assets, recordings or
dependencies were added. See [volcanic climbing pier notes](volcanic-climbing-piers.md).

The eighty six-sided niches, fitted limestone shoulders, seated calcite
reliefs, bronze restraints and backed corner construction in
`src/crystal-climbing-piers.js` are original project geometry. They reuse the
existing Rock Boulder Dry maps, original cavern strata shader and original
weathered-bronze shader. Exact vertex indexing preserves triangle attributes.
No external assets, recordings or dependencies were added. The six
documentation images are actual game captures converted losslessly to WebP,
with identical decoded RGBA pixels and dimensions. See
[crystal climbing pier notes](crystal-climbing-piers.md).

The forty circular registers, fitted radial surrounds, continuous bearings,
graduated bronze circles, orbital ellipses and stars in
`src/eclipse-climbing-piers.js` are original project geometry. They reuse the
existing observatory stone materials and original patinated-bronze shader,
with the already credited stone maps. Exact vertex indexing preserves triangle
attributes. No external assets, recordings or dependencies were added. The six
documentation images are actual game captures converted losslessly to WebP,
with identical decoded RGBA pixels and dimensions. See
[observatory climbing pier notes](eclipse-climbing-piers.md).

The silver bunchgrass, dry stems and low cushions in
`src/meridian-groundcover.js` adapt the project's original folded alpine leaves
from `src/sky-meadow.js`. Plant placement, wind and the dome-centered radial
paving in `src/meridian-terrain-material.js` are original project code. The
ground shader reuses the already credited local material maps. No external
assets, recordings or dependencies were added. The six documentation images
are actual game captures converted losslessly to WebP, with identical decoded
RGBA pixels and dimensions. See [observatory ground notes](observatory-grounds.md).

The eleven enclosure plans, 33 closed wall bays, dressed stone on both faces,
36 real clerestory slots, buried bed courses and caps in
`src/observatory-enclosures.js` are original project geometry. They reuse the
existing observatory stone materials and already credited material maps.
Finite rotated collision queries are original project code. No external
assets, recordings or dependencies were added. The eight documentation images
are actual game captures converted losslessly to WebP, with identical decoded
RGBA pixels and dimensions. See [observatory enclosure notes](observatory-enclosures.md).

The [return-cable geometry verification](cable-clearance.md) adds original
inspection code in `scripts/inspect-cable-parts.js` and two actual Low arrival
captures. Their lossless WebP conversions preserve decoded RGBA pixels and
dimensions. The depicted cable construction reuses the existing credited
materials. No external assets, recordings or dependencies were added.

The surface index, body-disk support and triangle collision queries in
`src/triangle-solids.js`, exposed for scanned rocks by
`src/nature-rock-solids.js`, are original project code. They reuse the existing
credited Rock Moss Set 01 and desert stone geometry, preserving authored
placements and render assets. No external assets, recordings or dependencies
were added. The four documentation images are actual game captures converted
losslessly to WebP, with identical decoded RGBA pixels and dimensions. See
[scanned-rock contact notes](nature-rock-contact.md).

The [observatory body-clearance repair](observatory-body-clearance.md) extends
original project triangle collision code and seats the original bronze
meridian marks into the terrain. It reuses the existing credited stone maps,
bronze material, explorer model, positioned soundscape and quiet chapter scores.
No external asset, recording, music or dependency is added. Its six
documentation images are actual game captures converted losslessly to WebP,
with identical decoded RGBA pixels and dimensions.

Terrain, clustered grass blades, climbing leaves, roots, shader fire, and the current ruin geometry are generated by project code. The vegetation shaders add restrained wind animation. The jungle sky uses the Three.js analytical daylight shader. These are real-time assets and effects, separate from the generated campaign artwork.

The sky chapter's suspension bridges, folding decks, cables and safety tether are original project geometry. The current fitted-stone piers, supported timber headers, weathered boards, lashings, cable drums and rope-surface shader are in `src/sky-bridge-art.js`. They reuse the existing local rock and monastery wood maps and the project's bronze shader; rope fibres are procedural. Span and drum creaks use the original rope synthesis, with no new external assets or recordings. [Bridge construction notes](sky-bridge-art.md) record the implementation and verification.

The crystal chapter's inner vaults, six-sided quartz prisms, mineral beds, stalactites, falling drops, and impact rings are generated by project code. The cave wall material reuses the local Rock Boulder Dry maps, with procedural strata and wetness; it is not a separate cave scan. Quartz uses an original physical material and internal-band shader. Existing local water-drip recordings and synthesized resonance supply its environmental sound. No additional third-party files were downloaded for this enclosure.

The [column-cap landing repair](observatory-cap-landings.md) retains the same
original masonry and explorer assets. Its six documentation views are actual
game captures converted losslessly to WebP. Support, departure and visual
footing changes add no third-party geometry, images or sound recordings.

The [shaft-footing repair](observatory-shaft-footing.md) changes support and
vertical collision handling while retaining the existing masonry, explorer and
audio assets. Its six documentation images are actual game captures, including
an unresolved rendering artifact and a matching clean view. They are converted
losslessly to WebP with identical decoded RGBA pixels and dimensions. No new
third-party models, textures or sound recordings are introduced.

The [finite-shading repair](shader-bloom-finiteness.md) changes the original
flame and courier-sailcloth shaders while retaining their existing geometry,
maps, recordings and music. Its eight documentation images are actual game
captures converted losslessly to WebP, with identical decoded RGBA pixels
and dimensions. No new external assets or dependencies are added.

The final observatory's closed bronze dome shells, hinges, orbital bands, graduated markers, and eclipse sky are original project geometry and shaders. Its arcades reuse the project's fluted-column and arch-stone generators, with the existing local Worn Rock Natural 01 and Marble Rock 02 maps. Patina is generated by shader noise. Machinery, resonance, and the quiet choir arrangement use the existing original Web Audio synthesis. No new third-party image, model, or sound files were downloaded for this chapter. [Observatory notes](observatory.md) record the implementation and verification.

The eight regional sanctuary gate designs are original procedural geometry in `src/sanctuary-gates.js`, reusing the credited local stone, plaster, timber, roof, snow and forge materials. Their reliefs, arches, fluted supports, roofs and scaled drive gears reuse the project’s original geometry builders. Mechanical and timber-drive sounds use the existing original Web Audio synthesis; no new recordings or music were downloaded.

## Explorer character and animation

`public/assets/characters/vesper.glb` combines the MakeHuman base mesh, adult female/athletic targets, MPFB Mixamo-compatible rig weights, and MakeHuman core clothing, hair, skin, eyes, eyebrows and eyelashes. These graphical assets are [CC0 under the MakeHuman asset license](https://static.makehumancommunity.org/about/license.html); the [system asset pack](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) lists the individual core assets. Original files and license headers remain under `asset-sources/characters/makehuman/`. Their source revisions and SHA-256 checksums are recorded in `sources.json`.

The fitted character uses female_casualsuit01, shoes04, ponytail01, high-poly eyes with the brown material, eyebrow001, eyelashes01, and young_caucasian_female skin. The clothing's base color was adapted using the built-in image generation tool; its original source is retained. The pack, straps, rope coil, belt equipment, gaiters and runtime sidearm are original project geometry.

Idle/walk/run locomotion comes from the Mixamo Vanguard animation distributed in the [Three.js r180 Soldier example](https://github.com/mrdoob/three.js/blob/r180/examples/models/gltf/Soldier.glb). [Adobe's Mixamo FAQ](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) permits incorporating its characters and animation into games. The donor remains as `asset-sources/characters/locomotion-source.glb`, outside the public website directory. The converter retargets animation, removes horizontal root motion, and fits skinned shoe height while preserving the donor’s running flight phase. This is an adapted character, not an original production sculpt.

[Character art notes](character-art.md) include the conversion method, final generated texture paths, exact prompts, and evidence. Reproduce source validation and the delivery GLB with `python3 scripts/download-explorer.py` and `node scripts/build-explorer.mjs`.

The unused Michelle reference remains under `asset-sources/characters/` for development and is not shipped.

Crouched movement uses the existing walk/idle clips with original runtime leg, arm and camera adjustments. Guardian facing, sight/hearing, investigation, suspicion cues and interface are original project code. Their sound cues and quieter footsteps reuse the existing Web Audio synthesis; no external stealth animations or recordings were added. See [stealth notes](stealth.md).

## Typography, icons, and code dependencies

- Cormorant Garamond and DM Sans are locally served Google Fonts. Their SIL Open Font License files are included in `public/assets/fonts/`.
- [Lucide](https://lucide.dev) icons — ISC license.
- [Three.js](https://threejs.org) — MIT license.
- [Vite](https://vite.dev) — MIT license.
- [glTF Transform](https://gltf-transform.dev) and [Meshoptimizer](https://github.com/zeux/meshoptimizer) — MIT license.

## Field recordings and original music

The bellkeepers’ hoist, paired lift controls, gallery layout, folding upper
crossing, refuge archive, floor maps and register are original project geometry,
code and writing in `src/bell-hoist*.js`. Its surfaces reuse the credited local
monastery stone, timber and snow maps, and its bell reuses the original monastery
bell geometry. Drive, wind and bell sounds use existing original Web Audio
synthesis; the mountain score uses its existing objective arrangements. No new
external assets, recordings or music were added. See the
[hoist verification notes](bellkeepers-hoist.md).

The hoist's revised grooved sheaves, modeled cable route, plank decks, guide
rollers, braced gantries, floor slabs, bell casting detail, slate canopy and
refuge furnishings are original geometry in `src/hoist-art.js`. Its procedural
bronze patina is original shader code. All textured surfaces reuse the local
monastery maps credited above; no external art, recordings or music were added.
[The art comparison](hoist-art.md) records rendered evidence and workload limits.

The Rainkeeper's causeway, its turning bronze channels, folding stone crossings,
six handwheels, sanctuary lamps, archive grille, rain drain, local map and keeper's
record are original project geometry, code and writing in `src/fire-vault*.js`.
The ratcheting handwheels, paired grips and their character interaction are also
original project code; they reuse the delivered character and hand rig credited
above. Its masonry and bowls reuse the credited temple maps and original
temple/shrine geometry. Fire and drips use the existing recordings listed below; the handwheel
and grille sounds use the existing original machine and hoist synthesis. No new
external assets or recordings were added. [Causeway notes](rainkeeper-causeway.md)
record the playable behavior and verification limits.

The eight playable resonance arrays, crystal mounts, numbered collars, handwheels, inlaid connections, wave rings, relational inscriptions and recovered memory fragments are original project code and writing in `src/resonance-courts.js` and `src/resonance-rules.js`. They reuse the existing local quartz geometry, mineral material, stone and patinated bronze. The paired tuning tones use original harmonic synthesis in `src/audio.js`; no new external art, recordings or music were added.

The forge's eight thermal regulators, 102 chambers, handwheels, hinged shutters, coolant spouts, linked conduits and coordinate plaques are original geometry and code in `src/thermal-courts.js`. Six coupling laws and eight firing records are authored in `src/thermal-rules.js`. They reuse the existing forge metal/stone textures, molten-material and steam shaders, and original Web Audio machine/steam synthesis. No new external art, recordings or music were added for these regulators.

The mountain's eight playable bell racks, ropes, pulleys, grip motion, hand poses, and composed lesson phrases are original project code in `src/bell-courts.js` and `src/bell-rules.js`. Their bronze shells reuse `bellGeometry()` from the monastery architecture, and their surfaces reuse existing local wood, stone, and patinated bronze materials. The positioned bronze strikes use original inharmonic synthesis in `src/audio.js`; no new external art or recordings were added.

The solar chamber mirrors, bronze supports, handwheels, collector shutters, receiver lenses, coordinate marks, and light-path presentation are original geometry and code in `src/solar-chambers.js`. The nine optical layouts are authored in `src/solar-rules.js`. They reuse the existing local environment materials and Web Audio machinery/crystal synthesis; this addition downloads no external art or sound assets. The silvered faces use the scene's environment reflection, not a planar mirror render.

All recordings are shipped locally under `public/assets/audio/`; runtime playback makes no third-party requests. The game downmixes recordings to mono for spatial positioning, limits long loops to 36 seconds, applies an equal-power seam crossfade, and adjusts RMS/peak level. Playback offsets vary between emitters. These are generic environmental recordings, not verified recordings of each chapter's geographic location.

| Local file      | Work and author                                                                                                          | License                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `birds.ogg`     | [Ambient Bird Sounds](https://opengameart.org/content/ambient-bird-sounds), isaiah658                                    | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `fire.ogg`      | [Fireplace Sound loop](https://opengameart.org/content/fireplace-sound-loop), PagDev; OGA's Ogg conversion of `fire.wav` | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `drips.flac`    | [Dripping water loop](https://opengameart.org/content/dripping-water-loop), Independent.nu, submitted by qubodup         | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `stream.ogg`    | `stream3.ogg` from [Stream Sounds](https://opengameart.org/content/stream-sounds), kurt                                  | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)     |
| `waterfall.ogg` | `waterfall2.ogg` from [Stream Sounds](https://opengameart.org/content/stream-sounds), kurt                               | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)     |

Attribution to kurt, the original work, its license, and the looping/level changes is also visible in the game's Settings dialog. No endorsement by any recording author is implied.

Reproduce the bundled recordings with `python3 scripts/download-audio.py`.

The eight adaptive musical arrangements, musical puzzle cues, action effects, and supplemental wind/machine/crystal textures are original Web Audio synthesis in `src/audio.js`. No external music service or prerecorded soundtrack is used. The score uses sparse phrases, tonal pads, deliberately empty bars, and different instrument spectra, scales, motifs, tempi, and chord progressions for each chapter.

The Listening Gallery's authored labyrinth, shortcut shutters, engraved pulse
counts, map, expedition fragments and original four-second crystal phrases are
project code and writing in `src/echo-gallery*.js` and `src/audio.js`. Its masonry
and quartz reuse the existing credited stone maps and original cavern geometry.
The camera and source-clock synchronization are also original project code. No
external art, recordings or dependencies were added. See
[listening-gallery notes](listening-gallery.md) for behavior and verification.

The coral pump’s impeller, inspection casing, handwheels, gauge, pipes, cisterns,
receiving channel, masonry and inscriptions are original project geometry and
writing in `src/coral-pump*.js`. They reuse the existing coastal stone and mosaic
textures, patinated bronze shader, hydraulic stream shader, original machinery
synthesis and credited `stream.ogg` recording. No external assets or dependencies
were added. See [coral pump notes](coral-pump.md) for behavior and verification.

The [obsidian tempering railway](tempering-cart.md), including its cart, rails,
turntable, gallery, mounted inscriptions, coolant bath and work lamp, is original
project geometry and writing in `src/tempering-cart*.js`. Fitted paving reuses the
original garden geometry helpers. The railway uses the credited forge stone and
Rusty Metal 04 maps, existing water and steam shaders, and original machinery
synthesis and volcanic score. No external assets or dependencies were added.
The guide's screenshots are captures of the running game.

The [volcanic bank pass](volcanic-banks.md) adds original heightfield relief,
cooling-joint and ash shaders, charcoal tinting and three small fragment shapes
in `src/volcanic-*.js`. It reuses the credited forge stone and paving maps and
Rock Moss Set 01 scan textures; its tint is applied at runtime without changing
the source maps. No external art, recordings or dependencies were added. The
comparison images are unretouched game captures encoded as lossless WebP.

The [volcanic shoulder refinement](volcanic-shoulders.md) reuses the original
heightfield, crest-grading and underside-fitting code with the existing credited
terrain maps and Rock Moss Set 01 scans. No new external assets, recordings or
dependencies were added. Its six documentation witnesses are lossless WebP
conversions of actual game captures, retaining dimensions and RGBA values.

The [caldera skyline](caldera-rim.md) uses original heightfield geometry in
`src/forge-caldera.js`, original surface and haze code in
`src/caldera-material.js`, and the existing cloud-city background depth
technique. It reuses the credited Rock Face 03 color and normal maps without
modifying the source images. No new external assets, recordings or dependencies
were added. The guide's images are unretouched captures of the running game.

The [astral spindle crane](astral-crane.md), including its galleries, stair,
lattice boom, cable, spindle, inspection fork, counterweight wall, grips and
mounted plaques, is original project geometry and writing in
`src/astral-crane*.js`. It reuses the existing stone and bronze materials,
original paving/stone-block geometry helpers, and original machine, hoist and
wind synthesis. No external artwork, recordings or dependencies were added.

The [meridian escarpment](meridian-escarpment.md) is original project geometry
and shader code in `src/meridian-escarpment.js` and
`src/meridian-rock-material.js`. Its eroded shelves, fault variation, mineral
bands and distance haze reuse the existing **Rock Boulder Dry** color and normal
maps from Poly Haven, credited above. The background depth method uses the
project's existing caldera/cloud-city approach. No external art, recordings,
textures or dependencies were added.

The [meridian foreground banks](meridian-banks.md) use original heightfield
refinement and shader code in `src/meridian-geology.js` and
`src/meridian-terrain-material.js`. Their tilted shelves, interrupted joints,
dust and regional boulder shading reuse the credited **Rock Boulder Dry** maps
and existing loose-rock scans. Source images and scan geometry are unchanged.
No external art, textures, recordings or dependencies were added. Documentation
images are captures of the running game converted to WebP.

The [Echo Causeway](echo-causeway.md) uses original project geometry in
`src/echo-causeway-art.js`: fitted stone galleries, a staircase, telescoping
columns, bronze rails, engraved inlays and mounted instruction plaques. It
reuses the existing credited stone maps and original quartz geometry/shading.
Its eleven positional emitters use the existing original crystal synthesis;
no new external textures, models, recordings or dependencies were added. The
documentation images are captures of the running game.

The [cavern banks and mineral beds](cavern-banks.md) use original project
heightfield refinement in `src/cavern-geology.js`, shared limestone shading
in `src/cavern-strata.js` and fitted bed geometry in `src/cavern-geometry.js`.
They reuse the credited **Rock Boulder Dry** maps and existing loose-rock scans.
No new external images, models, recordings or dependencies were introduced.
Documentation images are captures of the running game converted to WebP.

The [cavern limestone formations](cavern-formations.md) use original closed
geometry and placement code in `src/cavern-formations.js`, sharing the existing
cavern material and credited **Rock Boulder Dry** maps. No external assets,
recordings or dependencies were added. The documentation images are lossless
WebP conversions of actual game captures, retaining dimensions and RGBA values.

The [Room of Wind](shutter-house.md) uses original timber walks, fitted masonry,
windbreaks, handwheels, louver boards, drive cables, warning ribbons and route
map artwork in `src/shutter-house*.js`. It reuses the credited monastery timber,
stone and snow materials and the existing original wind and hoist synthesis.
No external models, images, recordings or dependencies were introduced.
Documentation images are actual game captures converted to WebP.

The [shutter wheel contact and roof clearance](shutter-contact.md) update adds
original grip bars, bearing supports, ratchet geometry, iron/bronze material
settings and a character interaction in `src/shutter-motion.js`. It reuses the
credited Vesper mesh, original calibrated hand solver and existing environment
materials. No external assets or dependencies were introduced. Images are
captures of the running game.

The [Hanging Garden](hanging-garden.md) adds original timber spans, masonry
landings, bronze handwheels, mounted signs, counterweights, cables and map
artwork in `src/sun-bridge*.js`. It reuses the credited monastery timber, stone
and bark maps, the existing Vesper mesh and hand solver, and original hoist
synthesis. No new external models, textures, recordings or dependencies were
introduced. Documentation images are captures of the running game converted
to WebP.

The garden's [construction refinement](hanging-garden-construction.md) adds
original coursed shafts, segmented arches, timber trusses, handwheel plinths,
metal fittings, curved rope rails and lashings in `src/sun-bridge-art.js` and
`src/sun-bridge-construction.js`. Its vertex-based masonry weathering is an
original shader over the existing credited temple stone maps. It also reuses
the monastery wood, bark maps and project bronze/iron materials. No new
external assets, recordings or dependencies were introduced. Comparison
images are actual game renders converted losslessly to WebP.


The [Sunken Arcade](sunken-arcade.md) adds original flood-lock masonry, segmented
arches, dock shutters, a floating timber platform with bronze flotation tanks,
handwheel placements, an inspection passage, return stair and map artwork in
`src/arcade-lock*.js`. It reuses the credited palace plaster, stone, monastery
wood and bark maps, the project's bronze/iron materials, the existing character
and hand solver, original hoist synthesis and the already credited waterfall
buffer. No new external models, images, recordings or dependencies were added.
Documentation images are actual running-game captures converted to WebP.

The [bronze surface repair](bronze-surfaces.md) updates the shared procedural
shader in `src/observatory-geometry.js`. It adds no external models, images,
recordings or dependencies. The four comparison images are actual game captures
converted losslessly to WebP, with decoded pixel identity checked against their
source images. The separate material-review helper uses Three.js's bundled
`RoomEnvironment` for controlled lighting.

The [observatory foundation repair](observatory-foundations.md) adds original
stone footing geometry and corrected pedestal texture coordinates. It reuses
the existing credited stone maps and introduces no external assets, recordings
or dependencies. Four actual before/after game captures were converted losslessly
to WebP, with decoded pixel identity checked against their source images.

The [arrival camera and saved look angles](arrival-camera.md) use original project
code and introduce no models, textures, recordings or external dependencies.
The four comparison images are actual game captures converted losslessly to
WebP, with decoded pixel identity checked against their source captures.

The [solar handwheel mounts](solar-mounts.md) are original profiled castings in
`src/solar-mounts.js`, using the existing procedural bronze material. They add no
external assets, recordings or dependencies. The four comparison images are
actual game captures converted losslessly to WebP, with decoded pixel identity
checked against the originals.

The [jungle root repair](ruin-roots.md) adds original closed, tapered geometry in
`src/ruin-roots.js`, used by `src/ruin-growth.js`. It retains the existing credited
bark and climbing-leaf materials. No external assets, recordings or dependencies
were added. The four comparison images are actual game captures converted
losslessly to WebP, with decoded pixel identity checked against the originals.

The [court foundation and desert joint repair](court-foundations.md) adds original
procedural stonework in `src/masonry-footings.js` and the three chapter
architecture builders. It reuses the credited temple, sandstone and palace-stone
materials. No external assets, recordings or dependencies were added. The six
comparison images are actual game captures converted losslessly to WebP.

The [monastery foundation repair](monastery-foundations.md) adds original
procedural stone courses and recessed backing in `src/masonry-foundations.js`
and `src/monastery-architecture.js`. It reuses the existing credited temple
stone maps. No external assets, recordings or dependencies were introduced.
The comparison images are actual game renders converted losslessly to WebP.

The [desert survey mission](desert-survey.md) adds original lookout platforms,
optical instruments, carved monument silhouettes, paired door seals, cable-guided
stone leaves and chart artwork in `src/desert-survey*.js`. It reuses the already
credited temple stone maps, project bronze/iron shaders, original mechanical
audio and the desert survey score. No external models, recordings, images or
dependencies were added. Documentation images are actual game captures converted
to WebP.

The [discovery terrain repair](discovery-terrain.md) adds original height-field
code in `src/court-terrain.js` and an observer helper. It reuses the already
credited environment materials and introduces no external assets, recordings
or dependencies. The three documentation images are actual game captures
converted losslessly to WebP, with decoded pixel identity checked against their
source captures.

The [grounded discovery pass](discovery-props.md) adds original regional reading
stands, scrolls, books, tablets, cache containers and their fittings in
`src/discovery-props.js`, along with original placement and mesh-support code.
It reuses the already credited masonry, monastery timber/roof maps, camp
materials and project bronze shader. No external models, images, recordings or
dependencies were added. Its four documentation images are actual game renders
converted losslessly to WebP, with decoded pixel identity checked against the
source captures.

The [tempering approach repair](tempering-approaches.md) adds original terrain
weighting code and reuses existing credited ground and railway materials. It
introduces no external assets or dependencies. Its four documentation images
are actual game renders converted losslessly to WebP, with decoded pixel
identity checked against their source captures.

The [regional discovery settings](discovery-settings.md) add original broken
masonry, storage racks, sorting troughs, benches, pottery and column fragments
in `src/discovery-setting-art.js`. They reuse the existing credited stone,
timber, mosaic and paving maps, camp materials and project bronze shader. No
external assets, recordings or dependencies were introduced. The four
documentation images are actual final game captures converted losslessly to
WebP, with decoded pixel identity checked against their source captures.

The [solar and monastery chamber walls](desert-snow-chambers.md) extend original
project geometry in `src/chamber-walls.js`, reusing the existing solar relief
and timber builders. The sandstone, plaster, timber, temple stone, snow and
bronze retain their existing attribution above. No external assets, recordings
or dependencies were added. Four actual before/after game captures are converted
losslessly to WebP, with matching observer positions and decoded pixels checked.

The [monastery bell racks](bell-racks.md) add original masonry landings,
timber frames, bearing and pulley construction, moving rope wraps, braided
hand loops, attached nameplates and lesson stands in `src/bell-rack-art.js`.
They reuse the existing credited stone, timber and snow maps, project bronze
shader, rope material and original bell synthesis. No external assets,
recordings or dependencies were added. The four comparison images are actual
High game captures converted losslessly to WebP, with matching observer
positions and decoded pixel identity checked.

The [climbing-pier joint repair and cloud-citadel route review](sky-first-route.md)
use original project backing geometry in `src/traversal-art.js` and the existing
credited regional masonry materials. The route retains the existing original
hoist, wind synthesis and sky score. No external assets, recordings, music or
dependencies were added. The four documentation images are actual running-game
captures converted losslessly to WebP.

The [cloud chamber walls](sky-chamber-walls.md) add original jointed bands,
recessed tablets and bird, crosswind and terrace reliefs in
`src/sky-chamber-walls.js` and extend the project's fitted stone wall geometry.
They reuse the existing credited rock and temple maps, weathered wind bronze,
wind synthesis and sky score. No external assets, recordings, music or
dependencies were added. The four documentation images are actual game captures
converted losslessly to WebP, with normalized decoded pixel identity checked.

The [wind camera-clearance repair](wind-camera-clearance.md) adds original
capped-cylinder camera queries and component registrations in
`src/camera-collision.js` and `src/wind-courts.js`. It retains the credited
environment maps, original wind geometry, synthesis and sky score. No external
assets or dependencies were added. Its three documentation images are actual
game captures converted losslessly to WebP, with decoded RGBA identity checked.

The [wind foot-contact repair](wind-foot-contact.md) adds original shared grip
eligibility code and changes the ordering of the existing explorer's facing and
terrain fitting. It retains the credited character, materials, wind machinery,
procedural sounds and sky score. No external assets or dependencies were added.
Its four comparison images are actual game captures converted losslessly to
WebP, with matching player/camera positions and decoded RGBA identity checked.

The [wind grip construction and interaction repair](wind-grips.md) adds original
sleeved handgrips, fitted bearing plates and gussets, nameplate backing tabs,
component camera queries, a working look-point offset with body sight checks,
a rock-footprint reservation and a walking approach to the stance. It uses the
existing cylindrical hand solver and retains the credited character, materials,
wind synthesis and sky score. The bearing emitter follows its fitted mount.
No external assets or dependencies were added. Its four comparison images are
actual game captures converted losslessly to WebP, with paired player/camera
positions and decoded RGBA identity checked.

The [eagle-route catch repair](sky-eagle-route.md) adds original swept catch
transitions and adjusts the existing explorer's hanging lift and reach target.
It retains the credited character, climbing geometry, materials, positioned
rope synthesis and sky score. No external assets or dependencies were added.
Its four documentation images are actual game captures converted losslessly
to WebP, with decoded RGBA identity checked.

The [summit cable-frame repair](summit-cable-frames.md) adds original fitted
frame placement and splayed, braced arms, relocates the existing winch and seats
its terminal plates. It retains the credited chapter materials, character,
trolley geometry, procedural mechanical audio and themed scores. The positioned
winch emitter follows its moved mount. No external assets or dependencies were
added. Its three documentation images are actual game captures converted
losslessly to WebP, with decoded RGBA identity checked.

The [recovered fitting carrier](carried-fittings.md) adds original leather bands,
a metal bearing seat, stays and fitted pack shoes. It copies the existing
regional station components at their original dimensions, retaining their
credited materials and shaders. It follows the credited explorer's backpack
skeleton and shares the actor's camera coverage mask using independent material
copies. Existing mechanical audio and themed scores are retained. No external
assets or dependencies were added. Its three documentation images are actual
game captures converted losslessly to WebP, with decoded RGBA identity checked.

The [wind working-view repair](wind-working-framing.md) adds original camera
selection for accepted physical wheel interactions. It retains the credited
character, machinery, materials, positioned environmental and mechanical audio,
and themed scores. No external assets or dependencies were added. Its four
documentation images are actual game captures converted losslessly to WebP,
with decoded RGBA identity checked.

The cloud-city folding deck trusses are original geometry in `src/sky-bridge-art.js`.
They reuse the credited monastery wood maps and existing bridge timber shader;
no external model, texture or audio asset was added. The selected images in
[bridge deck frame notes](bridge-deck-frames.md) are actual runtime captures,
converted losslessly to WebP.

The eight [chapter relics](chapter-relics.md) and their fitted stands are original
geometry in `src/relic-art.js`. They reuse the credited chapter stone/rock maps
and existing worn bronze shader, with original material colors. Environmental
audio, mechanical sounds and themed scores are retained; no external asset or
dependency was added. Their eleven documentation images are actual runtime
captures converted losslessly to WebP, with decoded RGBA identity checked.

The [relic plate and crown bearing repair](relic-plate-bearing.md) adjusts that
original stand geometry and its physical support heights. It reuses the same
credited chapter masonry maps and worn bronze shader. Positioned sounds and
themed scores are retained; no external asset or dependency was added. Its
three documentation images are actual runtime captures converted losslessly
to WebP, with decoded RGBA identity checked.

The [regional counterweight chambers](regional-counterweights.md) extend that
original geometry with seven closed regional seals, chapter masonry copies,
terrain-fitted tablet bases and mounted fittings. They reuse the credited chapter
maps and existing wind metal shaders. Environmental and mechanical sounds and
themed scores are retained. No external asset or dependency was added. Their
four documentation images are actual game captures converted losslessly to
WebP, with decoded RGBA identity verified.

The [counterweight working-camera repair](counterweight-camera.md) adds original
camera prediction and view selection for accepted stone grips and slides. It
retains the credited explorer, chapter architecture, materials, positional sounds
and themed scores. No external asset or dependency was added. Its five
documentation images are actual game captures converted losslessly to WebP,
with decoded RGBA identity verified.

The [wider cloud chamber aisle](cloud-aisle.md) rebuilds original procedural
walls, longer framed louver leaves, hinge straps and crown bearings for the
first cloud court. It reuses the credited chapter masonry maps and existing
wind metal/timber materials. Positional drive emitters follow the moved
assemblies; environmental sounds and themed scores are retained. No external
asset or dependency was added. Its four documentation images are actual game
captures converted losslessly to WebP, with decoded RGBA identity verified.

The [cloud inscription relocation](cloud-inscription.md) moves the original
procedural tablet and its existing masonry, backing, metal fittings and bounds
onto a clear part of the forecourt. It retains the credited explorer, sounds and
themed scores. No external asset or dependency was added. Its four documentation
images are actual game captures converted losslessly to WebP, with decoded RGBA
identity verified.

The [elevated counterweight board views](counterweight-overview.md) add an
original camera preference and regression. Existing credited artwork,
distance-sensitive sounds and themed scores are retained; no external asset or
dependency was added. The four documentation images are actual game captures
converted losslessly to WebP, with decoded RGBA identity verified.

The [wind machinery walking-camera repair](wind-walking-camera.md) adds original
bounded view-clearance code and physical-camera regressions. It retains the
credited explorer, chapter art, positional sounds and quiet scores. No external
asset or dependency was added. Its five documentation images are actual game
captures converted losslessly to WebP, with decoded RGBA identity verified.

The [puzzle-pillar walking-camera repair](counterweight-walking-camera.md) extends
that original clearance code and adds physical chamber/support regressions and
a walking observer to the browser verifier. It retains the credited artwork,
distance-sensitive sources and quiet scores; no external asset or dependency
was added. Its five documentation images are actual game captures converted
losslessly to WebP, with decoded RGBA identity verified.

The [cipher component camera-bound repair](cipher-camera.md) adds original
clearance code derived from the delivered stone and bronze geometry. It retains
the existing credited artwork, positional machinery sources and quiet score;
no external asset or dependency was added. Its five documentation images are
actual game captures converted losslessly to WebP, with decoded RGBA identity
verified. The earlier entrance image remains credited to its preceding milestone.

The [cipher drive and footing repair](cipher-footings.md) adds original geometry
fitting, physical drive clearance and working-ground protection, with related
regressions. It retains the credited explorer, jungle art, positional sounds
and quiet scores; no external asset or dependency was added. Its six
documentation images are actual game captures converted losslessly to WebP,
with decoded RGBA identity verified.

The [cipher inspection framing repair](cipher-inspection.md) adds original
camera composition and geometry-fitting code. It retains the credited explorer,
jungle artwork, positional sounds and quiet scores; no external asset or
dependency was added. Its six documentation images are actual game captures
converted losslessly to WebP, with decoded RGBA identity verified.

The [cipher walking-view repair](cipher-follow.md) adds original nearby camera
composition, body-sight clearance and saved-arrival recovery code, with related
regressions. It retains the credited explorer, jungle artwork, positioned
machinery sounds and quiet scores; no external asset or dependency was added.
Its four documentation images are actual game captures converted losslessly
to WebP, with decoded RGBA identity verified. The earlier reverse view comes
from the drive and footing milestone's recorded physical-control observer.

The [regional court cover pass](court-cover.md) adds original assembled masonry,
cap fitting, botanical plaques, shell and solar relief reuse, timber ties and
regional cast markings. It reuses the existing credited stone, sandstone,
palace, foundry and monastery texture maps and the original patinated bronze
shader. No external asset or dependency was added. Its six documentation images
are actual game captures converted losslessly to WebP, with decoded RGBA
identity verified.

The [regional chamber floors](court-dais.md) add original tread assembly, flat
cap fitting and regional inlay paths, with related walking, guardian, dodge
and save-recovery code. They reuse the existing credited regional stone maps
and original patinated bronze shader. No external asset or dependency was
added. Its six documentation images are actual game captures converted
losslessly to WebP, with decoded RGBA identity verified.

The [wind-engine record terraces](wind-terraces.md) add original assembled
granite faces, flat fitted flags, recessed joints, bearing inlays, cast-feather
placement and attached ladder construction. They reuse the cloud-city's existing
credited masonry maps, original wind-metal materials, feather relief geometry
and engine inscription atlas. Character movement uses the existing credited
explorer model. No new external asset or dependency is introduced. Its four
documentation images are actual native-production or assisted game captures
converted losslessly to WebP, with decoded RGBA identity verified.

The [climbing roof and footing repair](climbing-footings.md) adds original
bonded paving, tapered flag geometry, fitted lower courses and backed wall
facings. It reuses the existing credited sanctuary, sandstone, monastery,
palace, foundry, cloud granite, cavern rock and observatory materials and the
original weathered bronze shader. No external asset or dependency is added.
Its four documentation images are actual game construction captures converted
losslessly to WebP, with decoded RGBA identity verified.

The [climbing ledge inlay repair](climbing-inlays.md) adds original shallow,
closed marker geometry and retains the existing weathered bronze material,
regional paving and credited explorer model. No external asset or dependency
is added. Its four documentation images are actual game captures converted
losslessly to WebP, with identical decoded RGBA pixels and dimensions.

The [summit winch-lead camera repair](climbing-camera-leads.md) adds original
camera-bound selection and rendered-geometry regressions. It retains the
existing cable geometry, regional materials, credited explorer, positioned
mechanical sounds and quiet themed scores. No external asset or dependency
is added. Its four documentation images are actual game captures converted
losslessly to WebP, with identical decoded RGBA pixels and dimensions.

The [regional cable-terminal pass](climbing-terminals.md) adds original stayed
frame construction, anchor fittings, eight regional header/cap treatments,
backed bronze carvings, frost and mineral materials, and rendered-geometry
regressions in `src/return-cable.js` and `src/cable-frame-art.js`. It reuses
the credited regional stone, timber and metal surfaces, explorer model,
positioned machine/hoist synthesis and quiet chapter scores. No external
asset, recording, music or dependency is added. Its four documentation images
are actual game captures converted losslessly to WebP, with identical decoded
RGBA pixels and dimensions.

The [coastal walking-camera repair](coastal-walking-camera.md) extends original
collision-response code and adds a delivered-map regression. Existing coastal
construction, credited regional materials, explorer model, positioned ambience
and quiet chapter/objective music are retained. No external asset or dependency
is added. Its four documentation images are actual game captures converted
losslessly to WebP, with identical decoded RGBA pixels and dimensions. The
comparison captions distinguish the original moving frames from stationary
replays of the same feet and chosen look.

The [climbing approach and return-cable camera repair](climbing-turn-camera.md)
extends original collision-response code and delivered-world regressions. It
retains existing chapter construction, credited regional materials and explorer
model, positioned ambience and quiet chapter/objective music. No external
asset or dependency is added. Its eight documentation images are actual game
captures converted losslessly to WebP, with identical decoded RGBA pixels and
dimensions. Captions distinguish moving baseline frames from stationary
camera replays, settled walking poses and the actual cable grip pose.

The [bridge approach-step repair](bridge-approach-steps.md) extends original
character movement code and adds delivered-map regressions. Existing bridge
construction, credited terrain and timber surfaces, explorer model, positioned
wind/mechanical ambience and quiet chapter scores are retained. No external
asset or dependency is added. Its four documentation images are actual game
captures converted losslessly to WebP, with identical decoded RGBA pixels and
dimensions. The comparison uses normal-controller walks on separate runtimes;
the revised support changes controller elevation and wind response.

The [solar instrument construction pass](solar-instruments.md) adds original
turned footings and castings, chamfered reflector shells, seated solar reliefs,
number brackets, guided shutters and sun-seal consoles in
`src/solar-instrument-art.js`. It reuses the credited sandstone colour, normal
and roughness maps, original weathered stone/bronze shaders and explorer,
positioned bearing and receiver synthesis, and quiet desert/objective music.
No external asset, recording, music or dependency is added. Its six public
images are actual game captures converted losslessly to WebP, with identical
decoded RGBA pixels and dimensions. The two comparison pairs retain exactly
their recorded feet, chosen look and camera coordinates on separate runtimes.

The [desert trail vegetation and distant range](desert-trail-landscape.md) extend
original project folded-leaf geometry and height-field landscape code in
`src/desert-groundcover.js` and `src/desert-horizon.js`. The existing credited
sand/rock textures, regional materials, explorer, positioned ambience and quiet
chapter/objective score remain in use. No external asset, recording, music or
dependency is added. The documentation comparisons reconstruct the preceding
horizon geometry and hide the new plants inside the current runtime, retaining
the recorded feet, look and camera. They are distinct from native screenshots
of the old built application. All six public images are lossless WebP conversions
of actual game captures, with identical decoded RGBA pixels and dimensions.

The [desert bank and ground-support refinement](desert-ground-support.md)
extends original terrain and palm-seating code, retaining the credited desert
textures, explorer, positioned ambience and quiet chapter/objective music.
No external artwork, recordings, music or dependencies are introduced. Its six
public images preserve decoded RGBA pixels and dimensions through lossless
WebP conversion. The bank pair uses separate before/after development runtimes;
the support and palm pairs reconstruct the earlier calculations inside the
revised runtime, with fixed cameras. Corrected support can change feet and
follow-camera elevation in the bank comparison.

The [desert terrace and rock-footing refinement](desert-terrace-approaches.md)
extends the original joined-court terrain method and the existing complete
stone-footprint probes. It retains the six credited desert scans, their shapes,
the original procedural rubble, desert textures, explorer, positioned ambience
and quiet chapter/objective score. No external asset, dependency, recording or
music is added. Its six public images are lossless game captures with unchanged
decoded RGBA pixels and dimensions. Earlier captures restore the four terrain
and stone-placement files from `76631e0`; later captures use the revised files.
Each pair fixes horizontal placement, input, simulation time and camera, while
terrain grading changes vertical support and the posed body.

The [desert foreground courtyards](desert-forecourts.md) add original masonry,
shade-gallery roofs, hollow octagonal cisterns and bronze bowls in
`src/desert-forecourts.js`, with authored annex plans in
`src/desert-forecourt-layout.js`. They reuse the credited sandstone maps and
original solar-panel carving generator. No external asset, dependency,
recording or music is introduced. Their construction comparisons hide or show
the new roots inside the revised runtime, with fixed explorer state and camera;
the terrain and existing scenery remain present.
The six public forecourt images are lossless WebP conversions of in-game
captures, verified to preserve decoded RGBA pixels and dimensions.

The [terrain and camp camera pass](terrain-camp-camera.md) extends original
camera framing and camp-batching code. It retains the credited explorer,
regional textures, camp artwork, positioned ambience and quiet adaptive score.
No external asset, recording, music or dependency is introduced. Its comparison
captures reconstruct the preceding camera solver and omit the new camp bounds
inside the current scene, preserving explorer pose, root and input look.
They are distinct from screenshots of the preceding production application.
The native release captures use the actual built interface and controls.
All fourteen public images are lossless WebP conversions of game captures,
verified to retain decoded RGBA pixels and dimensions.

The [camp body-clearance repair](camp-body-contact.md) extends original movement
and arrival code using the existing camp render geometry. It retains the
credited explorer, regional materials, camp artwork, positioned fire audio and
quiet scores. No external asset, dependency, recording or music is added.
Comparison captures restore the preceding narrow chest footprint and omit
hearth/kettle clearance in the current scene; their finite chest height follows
current furniture bounds. The requested hearth-centre root stays fixed for the old
control; the revised controller relocates it to legal ground while preserving
input look. These are assisted in-game comparisons, not captures of the
preceding production application.
The native captures use the actual built interface and controls. All twelve
public images preserve decoded RGBA pixels and dimensions through verified
lossless WebP conversion.

The [foreground foliage framing pass](foliage-framing.md) adds original shader
and view-framing code over the credited grass, regional plants, fern/shrub
models and tree leaf atlases. Their artwork, placement, wind, geometry positions
and bundled audio remain intact. No external asset, dependency, music or
recording is added. Comparison captures disable the new mask inside the current
scene while preserving pose, root, look, camera and simulation time. Native
captures use the actual built interface and controls. Fourteen public images
are verified lossless WebP conversions with identical decoded RGBA pixels and
dimensions.

The [cavern floor pass](cavern-deposits.md) adds original sediment shader layers
and shallow limestone-fragment geometry over the existing credited rock maps.
It introduces no external asset, dependency, music or recording. Comparison
captures reconstruct legal circuit stances in the current application, replace
the new terrain layers with the preceding layers and hide the new debris.
Both views refresh water reflections and preserve the same posed explorer,
position, look, camera and time. Native captures use the actual built interface
and controls.
Ten public images preserve decoded RGBA pixels and dimensions through verified
lossless WebP conversion.

The [crystal working-ground repair](crystal-working-ground.md) preserves
original court terrain beneath instruments during reservoir excavation. Its
documentation images are game captures with checked lossless WebP delivery.
No external geometry, texture, recording or dependency is added; existing
runtime asset attribution remains in effect.

The [crystal archive paving](crystal-floors.md) adds original stone coursing,
joint, fracture and inlay calculations in `src/crystal-floor-material.js`.
It reuses the existing credited stone paving and cavern maps without adding
an external asset, texture, recording or dependency. Documentation captures
come from the game; their lossless WebP delivery is checked against the
captured pixels and dimensions.

The [crystal archive wall detail](crystal-wall-detail.md) adds original blind-bay
profiles and geometric diagrams in `src/crystal-wall-art.js`, with shallow
inner masonry in `src/chamber-walls.js`. It reuses the existing credited wall,
trim and mineral-inlay materials. No external asset, texture, recording or
dependency is added. Its documentation images are game captures delivered as
checked lossless WebP files.

The [crystal camera recovery](crystal-camera-recovery.md) changes only the
existing follow-camera selection. Its documentation images are captures from
the game, delivered through checked lossless WebP conversion. Existing runtime
asset attribution remains in effect; no external asset or recording is added.

The [gentler walking-camera turns](walking-camera-turns.md) adjust the existing
walking follow response. Their documentation captures use current game assets
with the preceding and current camera modules; checked lossless WebP conversion
preserves the captured pixels. Existing asset attribution remains in effect.
No external geometry, texture, dependency, music or recording is added.

The [crystal resonator frames](resonator-frames.md) add original closed bronze
staves, hoops, splice straps, bearings, shafts, brackets and lathed limestone
footings in `src/resonator-frames.js`. Their stone material reuses the credited
Rock Boulder Dry maps with a reduced normal scale. The original quartz,
bronze, labels and positional tuning voices remain in use. No third-party
asset, recording or music is added. Documentation captures come from the game;
their lossless WebP delivery is checked against the captured pixels.

The [crystal archive vaults](crystal-vaults.md) add original closed masonry
ribs, springing blocks, crossed crowns, fitted bronze and an octagonal lantern
over existing credited rock maps and shared chamber materials. No external
asset, dependency, music or recording is added. Controlled comparison captures
recreate the preceding gate builders in the current environment, alternately
showing the old and new construction at the same observer lens, player state
and time, with refreshed reflections. Separate native captures use the actual
built interface and controls. Fourteen public images preserve decoded RGBA
pixels and dimensions through verified lossless WebP conversion.

The [jungle gallery layouts](jungle-galleries.md) add original authored pier
bearings, angled spans and continuous recessed roof cores in
`src/temple-galleries.js` and `src/temple-architecture.js`. They reuse existing
credited masonry materials and retain original pier facings and woody roots.
No external geometry, texture, dependency, recording or music is added. Six
intentional documentation images are actual game captures, delivered as
lossless WebP files with decoded RGBA pixels and dimensions checked against
their sources. Paired moon-court views use the preceding and current source
with identical construction-camera and lighting states.

The [guardian camera clearance](guardian-camera.md) uses bounds derived from
the existing original rigid guardian armor and its two delivery tiers. It adds
no geometry, external asset, dependency, recording or music. Six intentional
documentation images are actual game captures using the existing credited
assets; their lossless WebP files preserve decoded RGBA pixels and dimensions.
The preceding normal-camera view and current native arrival share player
position and chosen look; objective progress and interface presentation differ.

The [ground warning projection](ground-warning-projection.md) uses original
surface shader code and the existing warning controls. It introduces no
external geometry, texture, dependency, recording or music. Three intentional
documentation images are actual game captures using the existing credited
assets. Their lossless WebP files preserve decoded RGBA pixels and dimensions.
The preceding and current cavern-bank views share player position, chosen look
and warning centre in a prepared keeper windup on accepted guardian footing.
The third image uses the built portrait touch controls with a live warning.

The [crystal archive enclosures](crystal-enclosures.md) use original authored
room profiles, generated floor shader code, dressed piers, foundations and
calcite display geometry in `src/crystal-enclosure-plan.js` and
`src/crystal-enclosures.js`. They reuse existing credited rock maps, masonry,
bronze and mineral materials. No external texture, model, dependency, recording
or music is added. Four intentional documentation images are actual game
captures, with lossless WebP files checked for identical decoded RGBA pixels
and dimensions. The opposed wing uses a constrained construction observer;
the heart apse uses its follow camera, both with prepared restored progress,
hidden guardians and muted sound. The remaining images show the current built
interface: a paused occupied-display recovery with its pause modal hidden, and
the portrait tuning controls.

The [frozen ground](water-ripples.md#frozen-ground) uses the color, OpenGL normal
and roughness maps from [Ice 002 by ambientCG](https://ambientcg.com/view?id=Ice002),
a procedural material distributed under
[CC0 1.0 Universal](https://docs.ambientcg.com/license/).
The three 1K JPEG files are unmodified; the game shader controls their tint,
scale and blending into snow. [The source manifest](../asset-sources/frozen-ground/sources.json)
records archive members, delivery paths, byte lengths and SHA-256 checksums;
[the license record](../asset-sources/frozen-ground/LICENSE.md) accompanies it.
No external model, recording, music or dependency is added.
Four frozen-ground documentation images are actual game captures, exported as
lossless WebP with identical decoded pixels and dimensions. The previous/current
pair switches the old flat planes and new terrain shading at the same observer
camera and time; the approach uses the follow camera with prepared progress.
The portrait image shows the built release after native touch movement, with
its pause dialog hidden for the photograph.

The [forge chamber roofs](forge-art.md#objective-chamber-roofs) use original
profile, panel, gable, vent and lantern geometry in `src/forge-vaults.js`.
They reuse the existing credited volcanic rock, corroded metal and masonry
materials. No external texture, model, recording, music or dependency is added.
Four intentional documentation images are actual game captures; their lossless
WebP exports preserve decoded pixels and dimensions. The preceding/current
barrel pair shares its observer camera, fresh progress and simulation time.
The twin-ridge view is another chamber in that survey. The portrait view uses
the built game after movement and reload at its prepared first-objective approach,
with the pause dialog hidden.

The [columnar basalt outcrops](basalt-outcrops.md) use original convex-cell,
fracture, cap and placement code in `src/volcanic-outcrops.js`, reusing the existing
credited volcanic stone maps and project shader. The closer portrait regulator
camera is also original project code. No external texture, model, recording,
music or dependency is added.
Five documentation images are actual game captures exported as lossless WebP
with identical decoded pixels and dimensions. The basalt hidden/visible pair
uses the same current world, observer and simulation time; it is not the full
preceding release. The forge context is another ground observer. The portrait
pair compares an obstructed static survey with an active sixth-regulator release
touch interface; those two captures use different prepared progress states.

The [foundry workyards](forge-workyards.md) use original bay, shelter, furnishing
and placement code in `src/forge-workyard-art.js` and `src/forge-workyards.js`.
They reuse the project's gear and vessel construction and existing credited
volcanic stone, corroded metal and court-paving materials. No external model,
texture, recording, music or dependency is added. Three intentional documentation
images are actual game captures exported as lossless WebP with identical decoded
pixels and dimensions. The casting-yard view is a prepared ground observer with
the character hidden; the keyboard and portrait touch images show the built
release from prepared saves, with the pause dialog hidden for the photograph.

The [forge gravel and ash](forge-ground.md) use Rocks Ground 09 by Rob Tuytel,
published by [Poly Haven](https://polyhaven.com/a/rocks_ground_09) under
[CC0](https://polyhaven.com/license). The three 2K delivery JPEGs are recompressed
color, OpenGL normal and roughness maps with retained dimensions. The
[manifest](../asset-sources/forge-ground/sources.json) records both source and
delivery hashes and conversion settings; the
[license note](../asset-sources/forge-ground/LICENSE.md) records provenance.
Charcoal tint, wind-shaped ash and mineral staining are original project shader
work. No source-site reference render is redistributed.
Three documentation images are actual game captures exported as lossless WebP
with identical decoded pixels and dimensions. The material comparison restores
the preceding shader and flat maps in the same current world, observer and
simulation time, with the character hidden. The portrait shows the built game
after native touch movement and reload, with its pause dialog hidden.

The [forge chamber bays](forge-wall-bays.md) use original profiles, closed
fittings and placement code in `src/forge-wall-art.js`, integrated with the
existing chamber masonry. They reuse the project's gear and dressed-stone
construction and the credited forge rock, paving and corroded-metal maps.
No external model, texture, recording, music or dependency is added.
Four documentation images are actual game captures exported as lossless WebP
with identical decoded pixels and dimensions. The paired wall views share
observer and simulation time; development views hide the character. The
portrait shows the built game after touch movement and reload, with its pause
dialog hidden.

The [furnace profiles and fitted gantries](forge-furnace-profiles.md) use original
project construction in `src/forge-furnace-art.js` and its forge integration.
Hollow sheet-metal lofts, fitted bands, hood seams, connected coolant vents and
continuous gantry joints reuse the credited forge stone and corroded-metal maps.
No external model, texture, recording, music or dependency is added.
Four documentation images are actual game captures exported as lossless WebP
with identical decoded pixels and dimensions. The paired smelting views share
observer and simulation time; development views hide the character. The active
vent uses prepared completed objectives, and the portrait shows the built game
after touch input and reload with the pause dialog hidden.

The [foundry forecourts](forge-forecourts.md) use original layout, masonry,
gallery, gateway and casting-bed construction in `src/forge-forecourt-plan.js`
and `src/forge-forecourts.js`. They reuse the credited volcanic stone and metal
materials, and Charlotte Baglioni's Volcanic Rock Tiles for the worn aprons.
No external model, texture, recording, music or dependency is added.
The two documentation images are direct game captures exported as lossless
WebP with identical decoded pixels and dimensions. The gateway uses a prepared
development view; the portrait shows the built game after touch input and
reload, with its pause dialog hidden.

The [foundry service halls](forge-interiors.md) use original project layouts and
geometry in `src/forge-interior-art.js` and `src/forge-interiors.js`. Their ducts,
screens, vessels, gears, beds, burners, fins, cradles and wall lamps reuse the
credited volcanic stone and corroded-metal maps. No external model, texture,
recording, music or dependency is added.

The two documentation images are actual game captures exported as lossless
WebP with identical decoded pixels and dimensions. The gear hall uses a prepared
development view; the portrait shows the built game after touch movement and
reload, with its pause dialog hidden.

The two [service-hall landing comparison](forge-interior-landings.md) images are
actual prepared development captures, before and after the support correction.
Their follow cameras frame the respective recorded player positions. Both are
lossless WebP exports with identical decoded pixels and dimensions; there is no
cropping or image retouching. The repair adds no external asset.

The [geothermal vents](fumaroles.md) use original annular geometry and mineral
colour variation in `src/fumaroles.js`, reusing the credited Rock Face 03 maps by
Dario Barresi and Rico Cilliers. Steam extends the project's existing particle
and synthesized audio sources. No external asset is added. The two images are
lossless exports of actual game captures with identical decoded pixels and
dimensions: a prepared development view and a built-game touch rim-save arrival.

The two [cooling-column bank-contact images](basalt-bank-contact.md) are lossless
exports of actual prepared development observers, with identical decoded pixels
and dimensions. They use the existing credited volcanic geometry and maps; no
new external asset is added.

The [crystal light-clearance comparison](crystal-light-clearance.md) uses actual
prepared development captures at the same recorded camera and simulation time.
Both images are lossless WebP exports with identical decoded pixels and
dimensions. The light-position repair reuses the existing credited geometry,
materials and textures and adds no external asset.

The [coastal bank-shoulder comparison](coastal-bank-shoulders.md) uses actual
prepared game captures at the same recorded camera and simulation time. Both
images are lossless WebP exports with identical decoded pixels and dimensions.
The terrain repair reuses the existing credited coastal materials and geometry,
with original project height-shaping code and no new external asset.

The four [cloud-valley comparison images](cloud-city-valleys.md) are actual
prepared game captures. Each before/after pair shares its recorded camera,
quality and simulation time. Lossless WebP exports retain the decoded pixels
and dimensions of their sources. The range revision extends the project's
original Andean height shaping and reuses the existing credited rock textures,
clouds and lighting; no external asset is added.

The [cloud-contact comparison](cloud-contact.md) contains two lossless exports
of actual prepared game captures, retaining their decoded pixels and dimensions.
The shared diagnostic camera sits ten metres above the recorded standing
observer to expose the lower bank. The control removes only the new opacity
factor. The cloud-contact code and height texture are original project work
using the existing credited terrain; no external asset is added.

The four [HUD readability images](hud-readability.md) are actual prepared game
captures using the existing credited world and explorer assets. Each pair
shares a frozen world, camera, pose and Performance preset. The control restores
the preceding HUD placement, styling and type sizes; the revision displays the
current interface. The original 540 × 900 images are exported as lossless WebP,
without cropping or retouching. The layout and CSS backing are original project
work and add no external asset, font or recording.

The three [natural foothold images](natural-footholds.md) are actual prepared
game captures using the existing credited character, wood, terrain and lighting.
The unsupported and recovered arrivals show the same older save before and
after physical recovery; their positions and automatically fitted cameras
differ. The earned-root image shows a separate live approach to a genuine
tread. Lossless WebP exports preserve every decoded pixel and the original
1280 × 800 dimensions, without cropping or retouching. The contact changes add
no external asset or recording.

The [nine wind-chamber upper profiles](wind-chamber-crowns.md) use original
geometry in `src/wind-chamber-crowns.js`, extending the existing fitted granite,
dressed stone, timber and bronze reliefs. They reuse their credited materials
and introduce no external asset or recording. The four comparison images are
actual prepared game captures. Each before/after pair shares its camera,
quality and simulation time; the lossless WebP exports retain source pixels
and dimensions without cropping or retouching.

The two [jungle tree-base comparison images](jungle-tree-bases.md) are actual
prepared High-preset canvas captures sharing their player, camera and world
time. Their lossless WebP exports preserve source pixels and 1280 × 800
dimensions without cropping or retouching. The repair changes specimen seating
and exposed-foothold selection using the existing credited tree scans,
character, terrain and lighting. It adds no external asset, recording or
dependency and leaves the runtime asset files unchanged.

The four [secondary HUD comparison images](hud-secondary.md) are actual
prepared Performance-preset captures using the existing credited world,
character and interface assets. Each pair shares a frozen world, camera and
pose; the preceding control replaces the stylesheet, with CSS transitions
frozen for both. Two 540 × 900 portrait images and two 1280 × 800 desktop
images are exported as lossless WebP with identical source pixels and
dimensions, without cropping or retouching. The CSS backing and type changes
add no external asset, font or recording.

The [jungle pier contact image](jungle-pier-contact.md) is an actual prepared
High-preset canvas capture using the existing credited temple masonry,
vegetation, explorer and lighting. Its lossless WebP export retains source
pixels and 1280 × 800 dimensions without cropping or retouching. The review
adds an original inspection helper, with no change to the masonry or external
assets.

The four [contextual HUD comparison images](context-status.md) are actual
prepared High-preset captures using the existing credited world, explorer and
interface assets. Each pair shares a frozen world, camera and pose; the control
restores the preceding stylesheet while both retain the current marker policy.
The detected-state pair uses a UI-state fixture. Lossless WebP exports preserve
the source pixels and dimensions without cropping or retouching. The backing,
visibility and compact-layout changes add no external asset, font or recording.
The fifth contextual-HUD image is an actual 812 × 375 production Performance
capture after native touch input, with the game paused and its dialog hidden.
Its lossless WebP export also retains every source pixel and dimension without
cropping or retouching.

The two [current High entrance images](entry-review.md) are actual prepared
1280 × 800 raw-canvas captures of the volcanic and final chapters. Their lossless
WebP exports preserve the decoded pixels and dimensions without cropping or
retouching. This inspection reuses the existing credited scenery and character
assets, and adds no world geometry or external asset.

The [Meridian planting comparisons](meridian-planting.md) are six actual
1280 × 800 High-preset game captures. Each pair retains its recorded player,
camera and simulation time; lossless WebP exports preserve source pixels and
dimensions without cropping or retouching. The larger grasses, dry stems and
cushions adapt the project's original folded-leaf geometry and reuse the
existing credited world, explorer, materials and lighting. The pass introduces
no external asset, recording or dependency.

The [foundry floor courses](forge-floors.md) are original project-authored
procedural material patterns. They reuse the existing credited paving, terrain,
world and explorer assets, without a new external asset, texture or recording.
The six actual 1280 × 800 High-preset comparison captures share frozen cameras,
player positions and simulation times. Their controls disable only the new
floor treatment. The receiving approach uses the explorer's follow camera;
the pressure and heart views use elevated inspection cameras. Lossless WebP
exports preserve their source pixels and dimensions without cropping or
retouching.

The [scoria banks](scoria-banks.md) use original project-authored deformations
of Three.js geometry primitives, original deposit noise and the existing
credited forge stone materials. No external artwork, texture, recording or
dependency is added. Six actual 1280 × 800 High-preset follow-camera captures
compare the new fragments and ground treatment hidden/disabled against their
normal rendering in the same frozen physical world. Lossless WebP exports
preserve their source pixels and dimensions without cropping or retouching.

The [Rainkeeper masonry revision](rainkeeper-masonry.md) adds original closed
corbel and relief geometry in `src/rainkeeper-masonry.js`, adapting the project's
botanical carvings and reusing the existing credited temple material and world.
No external model, texture, recording or dependency is added. Its four actual
1280 × 800 High-preset follow-camera captures are exported losslessly to WebP;
decoded pixels and dimensions match their sources. The entrance comparison
uses the preceding published build and the revised build at the same prepared
position, heading and simulation time.

The [cavern mineral fields](mineral-fields.md) use original project-authored
quartz arrangements, heel seating and optical shader changes. They reuse the
existing credited cave, stone, explorer, lighting and sound assets. No external
model, texture, recording or dependency is added. Six actual 1280 × 800 High
captures compare published `c5d57ec` with the revised application at matching
player positions, cameras and zero elapsed simulation time. The entrance uses
the follow camera, the first court uses a prepared ground observer and the
detail uses a fixed art camera. Lossless WebP exports preserve decoded source
pixels and dimensions without cropping or retouching.

The [windowed archive fronts](crystal-facades.md) are original project-authored
profiles, pierced masonry, dressed courses and grounded footings. They reuse
the existing credited cavern, stone, explorer and sound assets, with no new
external model, texture, recording or dependency. Six actual 1280 × 800 High
comparison captures share prepared ground-observer cameras, player positions
and zero elapsed simulation time. Baseline runtime source hashes match
published `df1fb19`; revised images include the new fronts and footings.
Lossless WebP exports preserve decoded source pixels and dimensions without
cropping or retouching.

The [glossy crystal light-clearance follow-up](crystal-light-clearance.md) reuses
the existing credited cavern, stone, quartz, explorer and sound assets. It adds
no external model, texture, recording or dependency. Four actual 1280 × 800 High
captures share prepared standing positions, follow cameras and zero elapsed
simulation time within each before/after pair. Before runtime source hashes
match published `7b9f2c5`. Lossless WebP exports preserve decoded source pixels
and dimensions without cropping or retouching.

The [carved archive shutters](crystal-shutters.md) use original project-authored
recess layouts and stone/bronze geometry with the existing credited cavern,
explorer, material and sound assets. No external model, texture, recording or
dependency is added. Six actual 1280 × 800 High captures compare published
`67f6abb` with the revised application at matching prepared standing positions,
follow cameras and zero elapsed simulation time. Lossless WebP exports preserve
decoded source pixels and dimensions without cropping or retouching.

The [archive return and rim comparisons](crystal-returns.md) use existing
credited stone, inlay, cavern and explorer assets with original project-authored
projection and trim adjustments. No external model, texture, recording or
dependency is added. Four actual 1280 × 800 High inspection-camera captures
compare reconstructed published `8c8abe6` projection buffers with the final
revised application at matching cameras, prepared player positions and zero
elapsed simulation time. Lossless WebP exports preserve decoded source pixels
and dimensions without cropping or retouching.

The [cavern limestone terraces](cavern-flowstone.md) use original project-authored
closed shelf geometry and calcite shading with the existing credited cavern rock
textures, explorer and environment assets. No external model, texture, recording
or dependency is added. Four actual 1280 × 800 High captures compare the new
scenery hidden and visible in the same paused revised application, at matching
prepared player positions, follow cameras and zero elapsed simulation time.
Lossless WebP exports preserve decoded source pixels and dimensions without
cropping or retouching.

The [archive forecourt floors](archive-floors.md) use original project-authored
slab courses, inlays and weathering with the existing credited Rock Boulder Dry
textures. No external model, texture, recording or dependency is added. Six
actual 1280 × 800 High captures compare published `51aa1b5` with the revised
application at matching prepared player positions, follow cameras and zero
elapsed simulation time. Lossless WebP exports preserve decoded source pixels
and dimensions without cropping or retouching.

The [cavern boulder repair](cavern-boulders.md) reuses the six Rock Moss Set 01
scans and maps by Kless Gyzen, credited above. Limestone palette, world-space
mineral shading and detailed seating are original project code. No external
model, bitmap, recording or dependency is added. Six actual 1280 × 800 High
comparison captures share prepared player positions, cameras and zero elapsed
simulation time. Baseline runtime source hashes match published `5cbf7e5`;
revised hashes match the new application. Lossless WebP exports retain decoded
source pixels and dimensions without cropping or retouching.

The [Meridian architecture pass](meridian-architecture.md) adds original
project-authored roof profiles, closed bronze straps and fasteners, and
terrain-fitted stone thresholds. They reuse the existing credited bronze and
stone materials; no external model, bitmap, recording or dependency is added.
Six actual 1280 × 800 High comparison captures share prepared player positions,
follow cameras and zero elapsed simulation time. The roof baselines match
published `4564870`; the doorway baseline is the interim roof-only revision
before threshold construction. Revised captures match the final application.
Lossless WebP exports preserve decoded source pixels without cropping or
retouching.

The [Meridian door records](meridian-doors.md) are original project-authored
bronze plates, recess backs, stone emblems, borders and fittings. They reuse
existing credited stone and inlay materials and the existing procedural
patinated bronze. No external model, bitmap, recording or dependency is added.
Six actual 1280 × 800 High comparison captures share prepared player positions,
follow cameras and zero elapsed simulation time. Their baseline source hashes
match published `e68c603`; revised source hashes match the new application.
A seventh High capture uses a rear diagnostic camera and records the shallower
reliefs and remaining bronze-highlight finding. Lossless WebP conversion
preserves decoded source pixels and dimensions without cropping or retouching.

The [bronze highlight repair](bronze-highlights.md) uses original
project-authored procedural gradient weathering and roughness adjustments.
It retains the existing credited environment, geometry and material assets;
no external model, bitmap, recording or dependency is added. Six actual
1280 × 800 High captures compare the exact published `60c0505` bronze shader
with its revision in the same paused revised application, at matching prepared
inspection cameras, player positions and zero elapsed simulation time. These
are shader-toggle comparisons, rather than full application revision captures.
Lossless WebP exports preserve decoded source pixels and dimensions without
cropping or retouching.

The [Meridian gate crowns](meridian-gate-crowns.md) use original project-authored
stone profiles, fitted masonry and bronze marks, reusing the existing credited
stone and bronze materials. No external model, bitmap, recording or dependency
is added. Eight actual 1280 × 800 High comparison captures share prepared
standing positions, gameplay follow cameras and zero elapsed simulation time.
Baseline runtime source hashes match published `32a9d76`; revised hashes match
the new application. Lossless WebP exports preserve decoded source pixels and
dimensions without cropping or retouching.

The [orrery pedestals](orrery-pedestals.md) use original project-authored stone
profiles and course tones with the existing credited palace-stone maps. One
shared material reuses those maps; no external model, bitmap, recording or
dependency is added. Six actual 1280 × 800 High comparison captures share
prepared player positions, fixed inspection cameras and zero elapsed simulation
time. Baseline runtime source hashes match published `4266011`; final hashes
match the new application. Lossless WebP exports preserve decoded source pixels
and dimensions without cropping or retouching.

The [sanctuary control repair](sanctuary-controls.md) reuses the existing
counterweight stone, metal and crystal materials. The extended lower stone,
physical contact and emitter placement are original project code, with no new
external model, texture, recording or dependency. The two documentation figures
preserve actual gameplay pixels from a recorded occupied stance and a recovered
older arrival. Their player and camera positions differ because the old stance
is now rejected. These are prepared-state gameplay renders. Existing
attribution remains applicable.

The [Meridian consoles](meridian-consoles.md) are original project-authored
geometry. Their feet reuse the project's orrery profiles, and their dressed
stone shares the existing credited observatory texture objects. The bronze,
ivory hands and glass use project material code. No new external model,
bitmap, recording or dependency is added. Six actual 1280 × 800 High gameplay
and inspection figures record the preceding occupied position, the recovered
arrival and four revised consoles. Camera and player positions vary by view.
Lossless WebP exports preserve decoded pixels and dimensions without cropping
or retouching; preceding source hashes match published `c02fba7`, and revised
hashes match the new application.

The [Desert optical tables](solar-tables.md) use original project-authored
geometry with the existing solar casting and plate helpers. Their sandstone
maps share the chapter's existing credited textures. Bronze, enamel, ivory
mirror marks, glass and miniature sunlight use project material code. No new
external model, bitmap, recording or dependency is added. The documentation
figures are actual gameplay and construction renders from prepared states;
player and camera positions differ between the occupied and recovered arrivals.
Six 1280 × 800 High exports use lossless WebP with identical decoded source
pixels and dimensions, without cropping or retouching. Preceding runtime hashes
match published `613e732`; revised captures match the current application.

The [Desert sliding thresholds](solar-thresholds.md) use original project-authored
geometry with the existing credited sandstone maps and procedural bronze.
No external model, bitmap, recording or dependency is added. Six actual
1280 × 800 High gameplay and construction figures use lossless WebP conversion
with identical decoded source pixels and dimensions, without cropping or
retouching. The before/after departure shares its recorded camera; the revised
explorer stands on the new support. Other cameras and prepared motion states
vary by figure. Baseline runtime hashes match published `de0c00d`, and revised
hashes match the new application. Existing material attribution remains applicable.

The [nine Desert sanctuaries](solar-sanctuaries.md) use original project-authored
recessed masonry, roof structures, stone crowns and bronze witness marks. Their
materials and texture objects reuse the existing credited sandstone maps and
procedural bronze. No external model, bitmap, recording or dependency is added.
Eight actual 1280 × 800 High gameplay and construction figures are lossless WebP
exports with identical decoded source pixels and dimensions, without cropping
or retouching. The two before/after approaches share prepared player and camera
positions; other construction views and the prepared roof landing use different
positions. All 399 baseline runtime hashes match published `58a54fc`; the 400
revised runtime hashes match the new application. Existing attribution remains
applicable.

The [Desert sunlight revision](solar-light.md) uses original project-authored
shader code, cylinder profiles and per-circuit light styling. Existing credited
environment materials, models and audio remain in use; no external model,
bitmap, recording or dependency is added. Six actual 1280 × 800 prepared-state
figures cover High, Performance and Balanced rendering. Their lossless WebP
exports retain identical decoded source pixels and dimensions without cropping
or retouching. The before/after pairs share player and camera positions;
current-objective figures use separate prepared states. All 400 baseline runtime
hashes match published `d4e77df`; the 401 revised hashes match the new application.

The [eight monastery door pairs](monastery-doors.md) use original project-authored
timber profiles, recessed records, bronze fittings and finger recesses. A shared
red-paint material clones the existing credited timber maps; the wood, pale
backing and bronze reuse existing material and texture objects. No external
model, bitmap, recording or dependency is added. Six actual 1280 × 800 High
figures use lossless WebP exports with identical decoded source pixels and
dimensions, without cropping or retouching. The two before/after approaches
share prepared player and follow-camera positions; the memory and reverse
figures use construction cameras. All 401 baseline runtime hashes match
published `fcf6358`; the 402 revised hashes match the delivered application.

The [monastery bell ropes](monastery-ropes.md) use original project-authored
closed three-ply geometry, a procedural hemp shader and shared detail tiers.
The two documentation figures are lossless exports of actual game captures;
their close fitting views use diagnostic cameras. Existing credited timber,
stone, character and environmental audio assets remain in use. No external
model, bitmap, recording or dependency is added by this revision.


## Cast monastery finials

The eight roof finials and their fitted slate-bearing mounts are original
procedural geometry in `src/monastery-finials.js`. Bronze coloring, exposed edges
and patina are authored vertex data. Fine surface variation reuses the existing
`forge-metal-normal.jpg` and `forge-metal-roughness.jpg` maps from Amal Kumar’s
Rusty Metal 04, credited above. No new external art, recording or music is added.


## Snow-worn monastery courts

The nine slate course layouts, worn circulation fields, inset bands and snow
transitions in `src/monastery-paving.js` are original shader work. Surface detail
reuses the existing credited Monastery Stone Floor and Rock Boulder Dry maps.
The documentation figures are lossless exports of actual game captures; the
before view disables the new layer, verified against the published factory.
No new external bitmap, model, recording, music or dependency is introduced.


## Fitted monastery post brackets

The varied post brackets, beam-triangle clipping and lower shoulder profiles in
`src/monastery-brackets.js` are original procedural geometry. They reuse the
existing credited Wood Planks maps by Amal Kumar through the monastery timber
material. The four documentation figures are lossless exports of actual game
captures. No external model, bitmap, recording, music or dependency is added.


## Winter trail scree

The six fractured stone forms, their detail tiers and terrain fitting in
`src/snow-scree.js` are original procedural geometry. They reuse the existing
credited Rock Boulder Dry and Snow 01 terrain maps, with an original extension
to the project-authored snow material.
The four documentation figures are lossless exports of actual game captures.
No external model, bitmap, recording, music or dependency is added by this pass.


## Discovery rack bearing and terrain normals

The shelf-triangle cargo seating, fitted jungle rack tablet and terrain-normal
corner repair are original project code. Existing discovery geometry, materials
and their credited texture maps are reused. The two coastal documentation
figures are lossless exports of actual game captures; the earlier cargo factory
is restored only for the comparison image. No external model, bitmap, recording,
music or dependency is introduced.


## Regional discovery courts

The eight regional floor plans, furnishing layouts, convex terrain-triangle
clipping, polygon edge wear and shallow relief shading are original project
code. They reuse the existing credited regional paving and stone maps. The
four documentation figures are lossless exports of actual game frames, with
matched elevated inspection cameras and identical decoded source RGB pixels.
No external bitmap, model, recording, music or dependency is added by this pass.


## Graded jungle boundary and outer terraces

The boundary grade, outer forest-floor beds and erosion channels are original
procedural code. Corner-specific lighting repair reuses the project's terrain
normal fitter. Existing credited terrain, rock and woodland maps remain in use.
The two documentation figures are lossless exports of actual game frames with
matched prepared player and follow-camera positions. No external bitmap, model,
recording, music or dependency is added by this revision.


## Jungle cliff beds and descending-jump soles

The closed cliff beds, perimeter seating and camera cells are original
procedural geometry and code. They reuse the existing credited terrain and
rock maps through the jungle terrain material. Delivered-sole flight fitting
is original animation code, using the existing credited character asset.
The two documentation figures are lossless exports of actual game frames,
with matched prepared player and camera positions. No external bitmap, model,
recording, music or dependency is introduced.

## Exposed jungle cliff footing

The clipped walking-support index and revised natural-bank pose fitting are
original code, using the preceding cliff geometry, credited terrain maps,
character and island-tree assets. The tree-placement regression reads the
existing delivered trunk geometry; it introduces no model derivative.
The paired footing figures are lossless exports of actual High game frames
at matching player/camera coordinates and scene time. No bitmap, recording,
music, model or dependency is added to the playable assets.

## Bank resting stances

The sole-outline stance planner, bounded uphill foothold search and resting
plan cache are original code. They use the existing credited character,
terrain, jungle cliff and tree assets. The bank stance figures are lossless
exports of actual High game frames; no retouching or external imagery is used.
No model, texture, recording, music or dependency is added to the playable
assets in this milestone.

## Crouched hand clearance

The hand-joint skin probes and bounded crouch reach fitting are original code.
They reuse the existing credited character, terrain and cliff geometry. The
paired figures are lossless, unretouched crops of actual High game frames with
matched prepared player/camera coordinates and scene time. No new model,
texture, recording, music or dependency is added to the playable assets.

## Jungle cliff relief and stone surfaces

The upper-wall recesses and explicit stone-ledge material attribute are
original procedural code. They reuse the existing credited terrain/rock and
moss maps, character and forest assets. The paired eastern-cliff figures are
lossless crops of actual High game frames at matching player/camera coordinates
and scene time. No new texture, model, recording, music or dependency is added
to the playable assets.

## Weathered jungle buttresses

The height taper, uneven shoulders and recessed channels are original
procedural code, using the existing credited terrain/stone maps, character and
forest assets. The paired cliff figures preserve the RGB pixels of matching
High game-frame crops without retouching or resampling. No external model,
texture, recording, score or dependency is added to the playable assets.

## Jungle rim channels and natural footing

The planting-pocket planning, drainage, narrowed buttress construction and
footing/framing changes are original code. The small runtime planting hulls
are derived from the existing credited Island Tree 01 and 02 delivery geometry
across all three tiers, with a reproducible extraction script and delivered
geometry checks. The milestone reuses the existing credited terrain maps,
trees, character, recordings and scores. It adds no external model, texture,
audio or dependency. Its two documentation PNGs are complete, unretouched
captures from the running game; the occupied-bank capture follows normal
saved-game startup and sixty assisted idle updates.

The [Desert sanctuary exteriors](solar-exteriors.md) use original project-authored
polygonal stone cores, battered walls, cornices and staggered bevelled facing
stones in `src/solar-exterior-plan.js` and `src/solar-exteriors.js`. They reuse
the existing credited sandstone maps and stone UV helper. No external artwork,
audio, dependency or new material texture is added. The documentation images
are direct, unretouched game captures.

The [Desert shutter records](solar-shutter-records.md) use original project-authored
pictorial scenes and cast geometry in `src/solar-shutter-scenes.js`,
`src/solar-shutter-art.js`, `src/solar-cast-prism.js` and
`src/solar-cast-stroke.js`. They reuse the existing procedural bronze material
and original portal geometry helpers. No external model, bitmap, recording,
font or dependency is added. Their three documentation PNGs are complete,
unretouched High game captures with prepared cameras and the explorer hidden.


### Jungle sanctuary wall records

The eight jungle rear-wall frescos are original project artwork made with the built-in image generation tool. Their scenes follow the existing sanctuary trials: beacons, roots and a counterweight, rain channels, observation stations, an amber lens, hanging bridges, a beacon chain and the heart seal. They depict a fictional culture and are not archaeological documentation. No external reference image was used. The [exact prompt](art-prompts.md#jungle-fresco-atlas) and `asset-sources/jungle-records/sources.json` preserve provenance and hashes. `scripts/build-jungle-fresco.mjs` adds copied edge gutters and lossless encoding without changing painted cell pixels. The runtime asset is `public/assets/textures/jungle-records-atlas.webp`.

The closed stone/plaster slabs and joined frames are original geometry in `src/jungle-wall-records.js`; they reuse the existing credited temple stone textures and their normal and roughness maps. The atlas is shared across the eight chambers. No additional third-party model, texture, sound recording or dependency is introduced.
