# Baseline Audit — Upgrade Branch

**Branch:** `upgrade/v5-foundation`  
**Audit date:** 2026-12-31  
**Production branch:** `main` (not modified)

## Verified baseline

- The curriculum array in `index.html` currently defines **23** unit objects. The README previously claimed 25; this documentation mismatch has been corrected on this upgrade branch.
- The application is still primarily a single-page `index.html` with several extracted feature modules under `assets/`.
- Existing feature modules include the 3D viewer, study workbench, Notability export, learning center, glossary, quizzes, and AI Worker wiring.
- The 3D viewer file contained a literal backslash-n sequence between two JavaScript statements, which made the module syntactically invalid. This was corrected in the upgrade branch.
- The README's AI deployment instructions described OpenAI settings, while the checked-in Worker actually uses Gemini. The instructions have been aligned with the implementation.

## Changes made

1. Repaired the malformed newline in `assets/biology-3d.js`.
2. Added a missing-container guard and WebGL initialization fallback to the 3D viewer.
3. Prevented zero-height/zero-width canvas measurements from being applied to the camera projection.
4. Corrected the curriculum count in README from 25 to 23 based on the actual chapter data.
5. Corrected AI Worker setup documentation to use `GEMINI_API_KEY` and `GEMINI_MODEL`.

## Next checks

- Run JavaScript syntax validation for all inline scripts and extracted JavaScript modules.
- Verify local asset references and key feature entry points.
- Add regression checks before extracting more code from `index.html`.
- Browser-level interaction testing is still required for WebGL, file import/export, quizzes, local persistence, and AI connectivity.

## Scope and limitations

No content units or quiz questions were intentionally removed or rewritten. The production `main` branch has not been changed. This audit does not claim that live browser behavior has been fully tested.
