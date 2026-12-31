# Biology Master V8 — Major Overhaul

**Candidate branch:** `redesign/v8-25-unit-platform`  
**Production branch:** `main`  
**Release state:** Merged into `main`; GitHub Pages deployment completed successfully on 2026-12-31. Follow-up QA is checking externally hosted anatomy-image loading and accessibility.

## Product direction

V8 is a product-level redesign rather than a cosmetic patch. It establishes one canonical 25-unit curriculum and aligns the course reader, Study Desk unit selector, glossary, learning-center concept map, question metadata, progress tracking, and backup migration to the same sequence.

## Canonical curriculum decisions

| Unit | Chinese title | English title |
|---:|---|---|
| 09 | 植物的生殖、發育與世代交替 | Plant Reproduction, Development & Alternation of Generations |
| 10 | 基因表現調控與表觀遺傳 | Gene Expression Regulation & Epigenetics |
| 11 | 生物科技與基因工程 | Biotechnology & Genetic Engineering |
| 12 | 消化與營養吸收 | Digestion & Nutrient Absorption |

Units 1–8 retain their established order. Existing units after Unit 12 are shifted consistently, ending with Unit 25: Experimental Design & Scientific Inquiry.

## Delivered in this candidate

- Restored the 25-unit chapter sequence and added dedicated Unit 9 and Unit 10 lessons, English terminology, process diagrams, and comparison tables.
- Moved the existing biotechnology and digestion chapters to Units 11 and 12 without discarding their existing advanced sections or interactive digestion labs.
- Reattached digestion-specific rendering and content extensions to the new Unit 12 index; moved renal advanced content to the Excretion unit.
- Aligned the Study Desk selector, learning-center unit list, concept relationships, glossary categories, and curriculum JSON.
- Added a V5 learning-center storage key. Existing V4 23-unit progress is remapped to the new unit positions; V5 backups are used for future transfers.
- Added the V8 editorial interface layer with responsive layouts, dark-mode treatment, visible focus, reduced-motion and forced-colors support.
- Expanded automated checks to verify the 25-unit sequence, key unit placements, curriculum-map consistency, storage migration, and V8 stylesheet presence.
- Updated browser smoke coverage to open Units 9, 10 and 12 and check responsive widths.
- Production-branch syntax, curriculum-integrity and browser smoke checks passed; the Pages deployment workflow also completed successfully.

## Remaining release gates

1. Run the follow-up Playwright assertion that all four sourced Unit 12 images load with useful alt text.
2. Inspect generated desktop, tablet and mobile screenshots; automated geometry checks do not replace visual review.
3. Verify all existing interactive labs, 3D models, quiz feedback, glossary filters, notes, imports, exports and backup round-trips.
4. Continue expanding the English question bank. The current bank contains about 140 questions total, not 100 original questions per unit; do not advertise that target as complete.
5. Audit scientific diagrams and source/licence attribution, especially the digestive and reproductive systems.
6. Confirm the Cloudflare AI Worker separately; GitHub Pages cannot safely store API secrets.
7. Recheck GitHub Pages after any future content or asset changes.

## Data compatibility

V4 progress indices represent the former 23-unit sequence. V8 inserts new Units 9 and 10, so prior indices 0–7 remain unchanged and prior indices 8–22 move forward by two. The migration keeps review schedules and quiz history while remapping unit-keyed mastery and statistics. Users should export a backup before clearing browser data.

## Rollback

The production `main` branch is not changed by this candidate. If a release is later merged and a regression is discovered, revert the merge commit and redeploy GitHub Pages from the restored `main` branch.
