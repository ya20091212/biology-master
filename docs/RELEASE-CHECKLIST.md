# Biology Master — Pre-release QA Checklist

**Release candidate:** `redesign/v8-25-unit-platform`  
**Production branch:** `main`  
**Status:** Not approved for production. Keep `main` unchanged until every required gate is complete.

## V8 curriculum integrity

- [x] Canonical curriculum restored to 25 units.
- [x] Unit 9 is Plant Reproduction, Development & Alternation of Generations.
- [x] Unit 10 is Gene Expression Regulation & Epigenetics.
- [x] Unit 11 is Biotechnology & Genetic Engineering.
- [x] Unit 12 is Digestion & Nutrient Absorption.
- [x] Study Desk selector, glossary, concept map and course navigation aligned to the same 25-unit sequence.
- [x] Learning-center storage and backup schema upgraded to V5; V4 23-unit progress remaps to the new unit indexes.

## Automated checks

- [x] Production V8 syntax, curriculum-map and responsive browser smoke checks passed.
- [ ] Follow-up browser assertion verifies all four externally hosted digestive anatomy images load with alt text.

- [x] JavaScript syntax and project-structure checks pass on the release-candidate branch.
- [x] Curriculum map and prerequisite-graph checks pass.
- [x] Runtime course array reconciled to the canonical 25 units; advanced gene-regulation and plant-reproduction material retained within the matching units.
- [x] Extracted JavaScript module syntax checks pass.
- [ ] Re-run the complete workflow after the final browser-QA fixes.

## Manual browser regression — required

Run these checks on the release candidate in current desktop Chrome/Safari and mobile Safari (iPhone/iPad). Record the browser/device and result before release.

| Area | Check | Expected result | Status |
|---|---|---|---|
| Homepage | Open the homepage and follow every primary navigation link | Correct section opens; no broken or overlapping navigation | [ ] |
| Responsive UI | Check desktop, tablet, and narrow mobile widths; rotate the device | No horizontal page overflow; text and controls remain usable | [ ] |
| Course | Open Units 9, 10, 11, 12, 16 and 25 | Correct title, sections, diagrams, and unit navigation appear | [ ] |
| Plant reproduction | Check alternation-of-generations flow, ploidy table, pollination and double fertilization | Terminology, ploidy and life-cycle stages are accurate | [ ] |
| Gene regulation | Check operon, chromatin, DNA methylation, RNA regulation and bilingual glossary | Explanations distinguish prokaryotic and eukaryotic mechanisms | [ ] |
| Digestion module | Use enzyme, nutrient-transport, intestinal-atlas, and hormone interactions in Unit 12 | Controls respond; explanations and labels match the selected state | [ ] |
| Sourced anatomy images | Confirm all four Unit 12 external images load, have descriptive alt text and visible attribution | All four images render without broken-image placeholders | [ ] |
| Quiz | Filter by topic, answer questions, and inspect explanations | Questions load; answer feedback and explanations are correct | [ ] |
| Glossary | Search and filter terms | Results match the search and unit filters | [ ] |
| Learning center | Open progress and concept-map views | All 25 units appear and links open the matching course unit | [ ] |
| Local data | Change progress, reload, export, and re-import a backup | Progress persists; backup round-trip preserves supported data | [ ] |
| Study Desk | Import supported files, create notes/questions, and export | Supported formats work; clear errors appear for unsupported files | [ ] |
| 3D models | Load each model, rotate, zoom, switch models, and reset | Models load and controls work; unavailable WebGL shows a clear fallback | [ ] |
| Physiology lab | Switch among heart, neuron, and digestion activities | Displays and controls remain synchronized with the selected activity | [ ] |
| Accessibility | Navigate with keyboard; check visible focus, labels, contrast, and reduced motion | Interactive elements are reachable and states remain perceivable | [ ] |
| Dark mode | Toggle dark mode across homepage, course, quiz, and Study Desk | Text, controls, borders, and feedback remain legible | [ ] |

## AI Worker — separate deployment gate

- [ ] Deploy the Cloudflare Worker in the owner's Cloudflare account.
- [ ] Add `GEMINI_API_KEY` as a Worker Secret; never commit the key to GitHub.
- [ ] Configure the allowed origin for the production site.
- [ ] Verify the Worker health/configuration endpoint and test both text and image questions.
- [ ] Confirm useful error messages for missing secrets, invalid requests, and upstream API failures.

**Current known status:** the release-candidate branch contains the Worker source, health endpoint, Wrangler configuration, and deployment guide. The Worker itself has not been confirmed deployed, and the Gemini Secret has not been verified. The AI feature must not be described as operational until these checks pass.

## Release decision

Production release is permitted only when:

1. All manual regression checks above pass on the release candidate.
2. The AI Worker gate is either completed and verified, or the AI feature is explicitly disabled/labelled unavailable for the release.
3. The final GitHub Actions workflow passes.
4. The production deployment path and rollback commit are recorded.

A green syntax/integrity workflow is necessary but does not prove browser runtime behavior. Do not merge this release candidate into `main` solely because CI is green.
