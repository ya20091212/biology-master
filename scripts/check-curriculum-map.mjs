import fs from 'node:fs';
import assert from 'node:assert/strict';

const curriculum = JSON.parse(fs.readFileSync('data/curriculum-map.json', 'utf8'));
const html = fs.readFileSync('index.html', 'utf8');
assert.equal(curriculum.schemaVersion, 1, 'Unsupported curriculum map schema');
assert.ok(Array.isArray(curriculum.units) && curriculum.units.length > 0, 'Curriculum units are required');
const chapterStart = html.indexOf('const chapters = [');
assert.ok(chapterStart >= 0, 'Course chapter array was not found');
const chapterEnd = html.indexOf('\n];', chapterStart);
assert.ok(chapterEnd > chapterStart, 'Course chapter array terminator was not found');
const chapterSource = html.slice(chapterStart, chapterEnd);
const chapters = [...chapterSource.matchAll(/\{(?:title|"title"):"([^"]+)",(?:en|"en"):"([^"]+)",(?:desc|"desc"):"([^"]+)"/g)];
assert.equal(curriculum.units.length, 25, 'V8 must expose exactly 25 canonical units');
assert.equal(curriculum.units.length, chapters.length, 'Curriculum map and course chapter counts differ');
const unitIds = new Set();
curriculum.units.forEach((unit, index) => {
  assert.ok(unit.id && !unitIds.has(unit.id), 'Missing or duplicate unit id: ' + unit.id);
  unitIds.add(unit.id);
  assert.equal(unit.chapterIndex, index, 'Chapter index mismatch for ' + unit.id);
  assert.equal(unit.title, chapters[index][1], 'Chinese title mismatch for ' + unit.id);
  assert.equal(unit.titleEn, chapters[index][2], 'English title mismatch for ' + unit.id);
  assert.equal(unit.scope, chapters[index][3], 'Scope mismatch for ' + unit.id);
});
const concepts = curriculum.concepts || [];
const conceptIds = new Set();
for (const concept of concepts) {
  assert.ok(concept.id && !conceptIds.has(concept.id), 'Missing or duplicate concept id: ' + concept.id);
  conceptIds.add(concept.id);
  assert.ok(concept.label && concept.labelEn, 'Bilingual labels required for ' + concept.id);
  for (const id of concept.unitIds || []) assert.ok(unitIds.has(id), 'Unknown unit ' + id + ' in ' + concept.id);
}
const coveredUnitIds = new Set(concepts.flatMap(concept => concept.unitIds || []));
for (const unit of curriculum.units) {
  assert.ok(coveredUnitIds.has(unit.id), 'Every course unit must appear in the prerequisite concept map: ' + unit.id);
}
for (const concept of concepts) {
  for (const prerequisite of concept.prerequisites || []) {
    assert.ok(conceptIds.has(prerequisite), 'Unknown prerequisite ' + prerequisite + ' in ' + concept.id);
    assert.notEqual(prerequisite, concept.id, 'A concept cannot require itself: ' + concept.id);
  }
}
const visiting = new Set(), visited = new Set();
function visit(id) {
  if (visiting.has(id)) throw new Error('Prerequisite cycle detected at ' + id);
  if (visited.has(id)) return;
  visiting.add(id);
  const node = concepts.find(item => item.id === id);
  for (const prerequisite of node.prerequisites || []) visit(prerequisite);
  visiting.delete(id);
  visited.add(id);
}
for (const concept of concepts) visit(concept.id);

const learningScriptStart = html.indexOf('<script id="bm-learning-center-script">');
const learningScriptEnd = html.indexOf('</script>', learningScriptStart);
assert.ok(learningScriptStart >= 0 && learningScriptEnd > learningScriptStart, 'Learning center script was not found');
const learningScript = html.slice(learningScriptStart, learningScriptEnd);
const learningUnitsMatch = learningScript.match(/const units=\[([\s\S]*?)\];/);
assert.ok(learningUnitsMatch, 'Learning center unit list was not found');
const learningUnits = [...learningUnitsMatch[1].matchAll(/"([^"]+)"/g)].map(match => match[1]);
assert.equal(learningUnits.length, curriculum.units.length, 'Learning center and curriculum unit counts differ');
learningUnits.forEach((name, index) => assert.equal(name, curriculum.units[index].title, 'Learning center unit mismatch at index ' + index));
assert.ok(learningScript.includes('const concepts=['), 'Learning concept map data was not found');
assert.ok(learningScript.includes('bm-learning-center-v5'), 'Versioned learning data migration is missing');
assert.ok(html.includes('id="bmLcConceptMap"'), 'Concept map UI mount point was not found');
assert.equal(curriculum.units[8].title, '植物的生殖、發育與世代交替', 'Unit 9 must be plant reproduction');
assert.equal(curriculum.units[9].title, '基因表現調控與表觀遺傳', 'Unit 10 must be gene regulation');
assert.equal(curriculum.units[11].title, '消化與營養吸收', 'Unit 12 must be digestion');


assert.match(html, /THE BIOLOGY MASTER CURRICULUM · 01—25/, 'Visible curriculum range must match 25 units');
assert.match(html, /id="bmCourseUnitCount"\s*>25<\/b>/, 'Course overview must show 25 units');
assert.match(html, /id="bmCurriculumBadge">25 UNITS/, 'Curriculum badge must show 25 units');
assert.match(html, /id="bmCurriculumTotal">25 UNITS/, 'Curriculum total must show 25 units');
assert.doesNotMatch(html, /23 UNITS|01—23/, 'Outdated hard-coded counts must not remain');
const studyUnitSelect = html.match(/<select id="bmStudyUnit">([\s\S]*?)<\/select>/);
assert.ok(studyUnitSelect, 'Study Desk unit selector was not found');
const studyUnitOptions = [...studyUnitSelect[1].matchAll(/<option value="([^"]+)">/g)].map(match => match[1]);
assert.deepEqual(studyUnitOptions, curriculum.units.map(unit => unit.title), 'Study Desk unit selector must align with canonical curriculum');


assert.ok(html.includes('id="bmLcPathRecommendations"'), 'Learning path recommendation mount point was not found');
assert.ok(learningScript.includes('function conceptReadiness('), 'Learning readiness calculation is missing');
assert.ok(learningScript.includes('function renderLearningPath('), 'Learning path renderer is missing');
assert.ok(learningScript.includes('先備缺口'), 'Learning path prerequisite-gap explanation is missing');

console.log('Curriculum map validated:', curriculum.units.length, 'units,', concepts.length, 'concepts; bilingual chapter alignment and prerequisite graph are valid.');
