# Career deck image generation

The built-in imagegen tool generated these assets on 23 October 2026.
The selected direction is light editorial, with architectural detail and the website's pale slate palette.
The original PNG files live in `generated/`, while optimised WebP files live in `assets/career-deck/`.
The design study provides composition references. The implemented copy comes from the website and primary research papers.

## Design study

The tool used the following prompt without an input image.

```text
Create an art-direction study for a real applied scientist's career walking deck, as a single high-resolution landscape image showing three carefully designed 16:9 slide mockups arranged vertically or as a coherent presentation design board. The scientist is Vicky Feliren, whose story connects production machine learning, Southeast Asian research, and uncertainty-aware navigation. Style is light editorial, architectural, precise and inviting. Pale cool-grey paper (#f0f3f7), deep slate typography (#141c28), muted steel blue (#3f6490), small ochre details. Modern Space Grotesk-like headings and Manrope-like body type, clear scale and generous white space. First slide has the exact heading 'When should AI ask for help?' with 'Vicky Feliren' beneath, an architectural isometric cutaway of a building junction and a small blue navigation route. Second slide is a beautifully composed career journey from a dense Indonesian city to floodplain mapping and navigation, with the exact heading 'Real decisions shaped my research'. Third slide is a very restrained research result composition with the exact heading 'Uncertainty across a whole route', a route schematic and large whitespace. Make this specific to navigation and research, not a generic startup pitch. Use asymmetrical grids and meaningful full-bleed illustration crops. Keep all information sparse and realistic. No fabricated testimonials, company logos, badges, statistical claims, glowing brains, generic technology networks, gradient words, glass cards or watermarks. This is a planning design study, not an experimental figure or a photograph of a deployment.
```

## Navigation illustration

The tool used `generated/design-study.png` as a style reference.
The output is `generated/navigation.png` and its web version is `assets/career-deck/navigation.webp`.

```text
Use the attached design study only as a style reference. Create one finished, text-free architectural illustration for the opening slide of Vicky Feliren's applied-scientist career deck. It concerns indoor vision-and-language navigation and deciding when to ask for help. Show an elegant isometric cutaway of an actual indoor building with connected corridors, a meaningful three-way junction, walls, doorways, and a subtle blue route with a few small outlined circular waypoints. Leave the upper-left third relatively quiet so the page can crop and overlay small metadata. Match the study's pale cool grey #f0f3f7, off-white matte surfaces, muted steel-blue #3f6490 route, delicate architectural pencil details, restrained sage planting, soft daylight, and sophisticated editorial illustration finish. Wide landscape composition, crisp at high resolution, dimensional but not glossy, coherent perspective. This is a conceptual illustration, not a measured research route or screenshot. No typography, letters, numerals, labels, legends, arrows with text, charts, logos, watermark, glowing effects, people, portraits, or robots.
```

## Landscape illustration

The tool used `generated/design-study.png` as a style reference.
The output is `generated/landscape.png` and its web version is `assets/career-deck/landscape.webp`.

```text
Use the attached design study only as a style reference. Create one finished, text-free panoramic editorial illustration for Vicky Feliren's career journey, connecting his work on Indonesian city services and satellite flood mapping. A coherent aerial oblique landscape transitions from a recognisably Southeast Asian city of modest houses and a few modern buildings, through a wide river with an intact bridge and green floodplain fields, to a distant coastline and hazy low hills. Treat the landscape as a crafted architectural illustration with the same precise linework, subtle texture and matte colour as the study, not a real aerial photo or a map. Use pale cool-grey #f0f3f7 sky, off-white and steel-blue buildings, muted sage vegetation, natural restrained river blue, tiny warm ochre details. Soft daytime light. Wide panoramic composition around 3:1, with clear layered depth, generous calm sky in the upper third, readable landforms. No labels, lettering, numerals, logos, graphs, data overlays, actual flood extent claims, disasters, watermarks, glowing networks, or decorative frames.
```

## Sources and maintenance

The factual copy lives in `_data/career_deck.yml` and feeds both presentation formats.
The research results come from [ENCP v1, section VI-C](https://arxiv.org/html/2609.17499v1#S6.SS3).
The industry account comes from the existing Artefact case study and career record.
Preserve the simulated-assistance description and the interval coverage target when editing.

After editing, run `make check`, then `node scripts/check_career_deck.mjs --export`.
After that, rebuild the site so the exported PDFs appear in `_site/`.
The browser check uses installed Chrome through a debugging pipe and serves built files through request interception.
Therefore, it requires neither a local listening port nor package downloads.

Verification used Node 24.7 and cached Chrome Headless Shell 152.0.7977.42.
In the managed macOS sandbox, set `CAREER_CHROME_PATH` to that executable and add `--single-process`.
This option keeps the test browser inside one operating-system process.
Consequently, it avoids the sandbox restriction on macOS process services.
Add `--snapshots` to check both saved HTML previews directly from disk.

Open `preview.html` for the saved presentation and `one-page-preview.html` for its short introduction.
Both snapshots embed their fonts, illustrations, and scripts.
The rendered PDF overview is `overview.png`, and the summary preview is `one-page.png`.
