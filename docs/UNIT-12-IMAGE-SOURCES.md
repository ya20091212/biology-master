# Unit 12 image sources and attribution

The Unit 12 digestive-system atlas uses four external educational illustrations. The page keeps descriptive alternative text, source credits in each figure caption, and links each image to its source file or source page.

| Figure | Source | Required credit / licence |
|---|---|---|
| Digestive system overview | [NIDDK Media Library — Digestive System with English labels](https://www.niddk.nih.gov/news/media-library/23136) | NIDDK asks users to credit each image as: “National Institute of Diabetes and Digestive and Kidney Diseases, National Institutes of Health.” |
| Stomach wall histology | [Wikimedia Commons — Histology of Stomach.svg](https://commons.wikimedia.org/wiki/File:Histology_of_Stomach.svg) | Collectivedogs; derivative based on OpenStax; CC BY-SA 4.0. |
| Small-intestine histology | [Wikimedia Commons — 2418 Histology Small IntestinesN esp.jpg](https://commons.wikimedia.org/wiki/File:2418_Histology_Small_IntestinesN_esp.jpg) | OpenStax College; CC BY-SA 3.0. |
| Gastrointestinal tract wall layers | [Wikimedia Commons — 2402 Layers of the Gastrointestinal Tract.jpg](https://commons.wikimedia.org/wiki/File:2402_Layers_of_the_Gastrointestinal_Tract.jpg) | OpenStax College, Rice University; CC BY 3.0. |

## Review notes

- Keep the source and licence attribution visible in the figure captions; do not replace it with a generic “Internet image” credit.
- Preserve the distinction between an anatomical overview, stomach histology, small-intestine histology, and a schematic of the gastrointestinal wall layers.
- The stomach illustration is a teaching schematic, not a clinical histology slide. The figure caption must continue to say so.
- Keep descriptive `alt` text on all four images.
- The Playwright smoke test checks that all four images finish loading and have non-empty alternative text. If an external host becomes unavailable, replace the asset with a verified source rather than silently hiding the broken image.
