# Biology Master — Upgrade Roadmap

## Upgrade principles

1. Preserve the existing 23 curriculum units and all current question-bank content.
2. Keep the current GitHub Pages deployment working throughout the migration.
3. Make changes in small, reviewable commits on `upgrade/v5-foundation`; do not overwrite `main` during the audit.
4. Separate content, interface, and interactive learning logic gradually rather than attempting a risky one-step rewrite.
5. Treat scientific accuracy, accessibility, mobile usability, and source/licence transparency as release requirements.

## Baseline architecture

- `index.html`: current single-page application, curriculum content, question bank, navigation, and several interactive sections.
- `assets/atelier-ui.css`: visual-system and interface refinements.
- `assets/biology-3d.css`, `assets/biology-3d.js`, `assets/biology-real-models.js`: 3D model presentation and interaction.
- `assets/study-workbench.js`, `assets/notability-export.js`: study desk and export functionality.
- `worker/ai-solver-cloudflare.js`: server-side AI proxy template.

## Delivery sequence

### Phase 0 — Baseline and safety
- Record the current production branch and preserve it unchanged.
- Map script/style dependencies and key DOM IDs.
- Check that all 23 units, quiz questions, glossary, study desk, AI endpoint settings, physiology lab, and 3D model controls remain reachable.
- Identify external libraries, model assets, API assumptions, and licensing records.

### Phase 1 — Reliability, accessibility, and international UI
- Establish a consistent design system for navigation, course reading, assessments, study tools, and responsive layouts.
- Use international biology-learning platforms as pedagogical references while preserving original Biology Master content and identity.
- Fix verified broken links, runtime errors, and inconsistent UI states.
- Improve semantic landmarks, keyboard navigation, focus visibility, labels, and status announcements.
- Review mobile layouts, reduced-motion behavior, contrast, and loading/error states.
- Add lightweight automated checks where the current architecture permits.

### Phase 2 — Maintainable front-end structure
- Extract stable styles and scripts into focused files without changing behavior.
- Define shared data structures for units, questions, glossary terms, and interactive lab content.
- Add versioned content validation and regression checks.

### Phase 3 — Learning experience
- Add explainable learning-path recommendations based on recorded mastery, quiz accuracy, and prerequisite gaps.\n- Improve learning progress, review flows, and question explanations.
- Add bilingual terminology support and clearer learning objectives.
- Expand interactive physiology and 3D learning only after reliability checks.

### Phase 4 — Research-grade learning tools
- Add experiment design and data-analysis activities.
- Add carefully sourced research case studies and bioinformatics learning pathways.
- Improve AI tutoring with clear source grounding, privacy boundaries, and transparent limitations.

## Release gate

A phase is not ready to merge into `main` until the existing core content and workflows have been checked, the changed files have been reviewed, and the deployment path has been verified. Secrets and API keys must never be committed to the repository.


## High-school-first learning experience (2026-12-31)

- The primary audience is senior-high-school biology learners; university-level detail is supplementary rather than the default learning path.
- Course reader now derives a unit learning-goal list from its actual section headings, labels lesson sections as high-school core, and gives a clear concept-first / terminology-second study sequence.
- Responsive styling keeps the learning guide readable on phones and tablets.
- This is a learning-orientation and reading-hierarchy improvement, not a claim that every existing paragraph has already been audited against every local curriculum edition. Content-level curriculum mapping and exam-item review remain subsequent work.


## Visual quality gate (2026-12-31)

- Added a V5.1 editorial refinement pass: stronger typographic hierarchy, higher contrast, deliberate whitespace, a restrained forest-green feature surface, and less generic card treatment.
- Responsive composition is explicitly reworked for desktop, tablet, and mobile breakpoints.
- Visual acceptance is not yet claimed: actual browser/device review, image/art-direction review, and interaction-state checks remain release blockers. The design should be evaluated as a complete interface, not judged from CSS checks alone.
