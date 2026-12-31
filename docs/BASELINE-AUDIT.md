# Baseline Audit — Upgrade Branch

**Branch:** `upgrade/v5-foundation`  
**Audit date:** 2026-12-31  
**Production branch:** `main` (not modified)

## Verified baseline

- The curriculum array in `index.html` currently defines **23** unit objects. The README previously claimed 25; this documentation mismatch has been corrected on this upgrade branch.
- The application is still primarily a single-page `index.html` with several extracted feature modules under `assets/`.
- Existing feature modules include the 3D viewer, study workbench, Notability export, learning center, glossary, quizzes, and AI Worker wiring.
- The 3D viewer file contained a literal backslash-n sequence between two JavaScript statements, which made the module syntactically invalid. This was corrected in the upgrade branch.
- The study workbench OCR handler had a second literal backslash-n sequence outside a string, which also broke JavaScript parsing. This was corrected after the first CI run identified it.
- The README's AI deployment instructions described OpenAI settings, while the checked-in Worker actually uses Gemini. The instructions have been aligned with the implementation.

## Changes made

1. Repaired the malformed newline in `assets/biology-3d.js`.
2. Added a missing-container guard and safe zero-size canvas handling to the 3D viewer.
3. Prevented zero-height/zero-width canvas measurements from being applied to the camera projection.
4. Corrected the curriculum count in README from 25 to 23 based on the actual chapter data.
5. Corrected AI Worker setup documentation to use `GEMINI_API_KEY` and `GEMINI_MODEL`.
6. Repaired the malformed separator before the Study Desk OCR event handler.

## Next checks

- Run JavaScript syntax validation for all inline scripts and extracted JavaScript modules.
- Verify local asset references and key feature entry points.
- Add regression checks before extracting more code from `index.html`.
- GitHub Actions passed: all 7 inline JavaScript blocks, local script references, required feature entry points, and extracted JavaScript modules passed syntax/integrity checks.
- Browser-level interaction testing is still required for WebGL, file import/export, quizzes, local persistence, and AI connectivity.

## Scope and limitations

No content units or quiz questions were intentionally removed or rewritten. The production `main` branch has not been changed. This audit does not claim that live browser behavior has been fully tested.

## Follow-up hardening (2026-12-31)

- Added keyboard-visible focus outlines, touch-target sizing for coarse pointers, mobile safe-area padding, and forced-colors focus treatment in `assets/atelier-ui.css`.
- Added a graceful WebGL initialization fallback in `assets/biology-3d.js`: when the browser cannot create a WebGL renderer, the 3D panel displays an accessible status message instead of aborting the module without explanation.
- Improved 3D scene teardown: scene objects are removed through the Three.js object hierarchy, geometries are disposed, and scene-local materials/textures are released while shared palette materials remain intact.
- Validation boundary: GitHub Actions checks JavaScript syntax and project structure. It does not replace browser/device testing of WebGL rendering, model switching, touch gestures, or memory behavior.

## Learning-center integration (2026-12-31)

- Replaced the stale 25-item learning-center mastery list with the canonical 23 course units.
- Added a bilingual concept-map panel with 13 core concept groups, prerequisite references, and links into the corresponding course units.
- Added a one-time storage migration from the previous 25-slot learning-center model to the canonical 23-unit model. Legacy mastery values are retained and merged where the old curriculum had split topics; quiz attempts are mapped to the corresponding current unit.
- Versioned local learning storage as `bm-learning-center-v4` and backup exports as version 4 to prevent repeated remapping on later visits. Older backups are migrated on import.
- Extended the curriculum CI check to verify that the learning-center unit names and count exactly match the canonical curriculum and that the concept-map mount point and versioned migration are present.
- Validation boundary: automated syntax and data-alignment checks pass; actual browser-level testing of saved-data migration and course navigation remains necessary before production deployment.


## V5.1 visual refinement (2026-12-31)

The initial V5 visual layer was judged too generic for the intended international standard. A follow-up editorial pass increases hierarchy and contrast, reduces pill-like/card-heavy styling, and gives the homepage a clearer hero-to-navigation rhythm. This is a source-level design iteration only; visual QA on actual browser/device rendering remains outstanding.
