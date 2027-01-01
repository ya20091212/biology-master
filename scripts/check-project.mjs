import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const root = process.cwd();
const htmlPath = path.join(root, 'index.html');
assert.ok(fs.existsSync(htmlPath), 'index.html must exist');
const documentHtml = fs.readFileSync(htmlPath, 'utf8');
const courseDataPath = path.join(root, 'assets', 'biology-course-data.js');
const learningCenterPath = path.join(root, 'assets', 'biology-learning-center.js');
assert.ok(fs.existsSync(courseDataPath), 'Extracted course data module must exist');
assert.ok(fs.existsSync(learningCenterPath), 'Extracted learning-center module must exist');
// Build a source-only audit bundle so integrity checks cover extracted modules
// without requiring the production page to download them on initial load.
const html = documentHtml
  + '\n<script id="bm-course-data-audit">\\n' + fs.readFileSync(courseDataPath, 'utf8') + '\\n</script>'
  + '\n<script id="bm-learning-center-script">\\n' + fs.readFileSync(learningCenterPath, 'utf8') + '\\n</script>';

assert.ok(html.includes('const ambiguousChineseTerms = new Set(["相關","基質","受質","酯鍵"]);'), 'Ambiguous Chinese substrings must not receive misleading glossary labels inside longer words');
assert.ok(html.includes('const coreSectionTitlesByUnit = {'), 'Core lesson structure must be defined separately from the supplementary reference library');
assert.ok(html.includes('"0":["生命的共同特徵"') && html.includes('"11":["消化系統總覽"'), 'Units 1 and 12 must have curated core lesson selections');
assert.ok(html.includes('const unitLearningObjectives = {'), 'Learning objectives must be concise and independent of the number of content sections');
const coreMapStart = html.indexOf('const coreSectionTitlesByUnit = {');
const coreMapEnd = html.indexOf('const unitLearningObjectives = {', coreMapStart);
assert.ok(coreMapStart >= 0 && coreMapEnd > coreMapStart, 'All-unit core lesson map must be present');
const coreMapData = vm.runInNewContext('(' + html.slice(coreMapStart + 'const coreSectionTitlesByUnit = '.length, coreMapEnd).trim().replace(/;$/, '') + ')');
assert.equal(Object.keys(coreMapData).length, 25, 'Every one of the 25 units must have a curated core lesson pathway');
const objectivesStart = coreMapEnd;
const objectivesEnd = html.indexOf('function renderChapter(){', objectivesStart);
const objectiveKeys = [...html.slice(objectivesStart, objectivesEnd).matchAll(/^([0-9]+):\[/gm)].map(match => Number(match[1]));
assert.equal(new Set(objectiveKeys).size, 25, 'Every one of the 25 units must have concise learning objectives');

assert.ok(html.includes('class="bm-support-sections"'), 'Supplementary lesson sections must remain available in a collapsed reference library');
assert.ok(html.includes('非血基質鐵（non-heme iron）'), 'Non-heme iron terminology must be explicitly labeled');
assert.ok(html.includes('"植物激素":`<figure class="bio-figure lesson-concept-figure">'), 'Plant hormone concept figure must be embedded in the matching lesson section');
assert.ok(html.includes('data-hormone="motilin"') && html.includes('data-hormone="somatostatin"'), 'Digestive hormone lab must include motilin and somatostatin');
assert.ok(html.includes('const hormoneData={') && html.includes('somatostatin:['), 'Expanded hormone data must be defined for interactive selection');
assert.ok(!html.includes('磷酸二酯鍵（Ester bond）'), 'Phosphodiester bonds must not be mislabeled as ester bonds');
assert.ok(!html.includes('胺基可接受質（Substrate）子'), 'The word substrate must not be inserted into the phrase accepting a proton');
assert.ok(!html.includes('非血基質（Stroma）鐵'), 'Chloroplast stroma must not be inserted into the term non-heme iron');


const recommendationStart = html.indexOf('const curatedVideoRecommendations = ');
const comparisonStart = html.indexOf('const crossUnitComparisonData =', recommendationStart);
assert.ok(recommendationStart >= 0 && comparisonStart > recommendationStart, 'Curated video data must be embedded in the course source');
const recommendationLiteral = html.slice(recommendationStart + 'const curatedVideoRecommendations = '.length, comparisonStart).trim().replace(/;$/, '');
const videoRecommendations = JSON.parse(recommendationLiteral);
assert.equal(Object.keys(videoRecommendations).length, 25, 'Every curriculum unit must have curated video recommendations');
const recommendedVideoCount = Object.values(videoRecommendations).reduce((total, items) => total + items.length, 0);
assert.equal(recommendedVideoCount, 187, 'The video-led curriculum must include 187 curated official-catalog videos across all 25 units');
const expectedVideoCounts = {'0':17,'1':14,'2':4,'3':6,'4':7,'5':8,'6':7,'7':6,'8':6,'9':3,'10':7,'11':6,'12':6,'13':6,'14':8,'15':8,'16':8,'17':8,'18':8,'19':8,'20':8,'21':8,'22':7,'23':7,'24':6};
for (const [unit, items] of Object.entries(videoRecommendations)) {
  assert.equal(items.length, expectedVideoCounts[unit], 'Unit ' + (Number(unit)+1) + ' has an unexpected video-led curriculum count');
  assert.equal(new Set(items.map(item => item[1])).size, items.length, 'Unit ' + (Number(unit)+1) + ' contains duplicate video IDs');
}
const coreMap = coreMapData;
const hintsStart = html.indexOf('const inlineVideoSectionHints = ') + 'const inlineVideoSectionHints = '.length;
const hintsEnd = html.indexOf('function getInlineVideoSectionIndex', hintsStart);
const videoHints = JSON.parse(html.slice(hintsStart, hintsEnd).trim().replace(/;$/, ''));
for (const [unit, items] of Object.entries(videoRecommendations)) {
  assert.equal((videoHints[unit] || []).length, items.length, 'Unit ' + (Number(unit)+1) + ' must provide one lesson-placement hint per video');
  for (let i = 0; i < items.length; i++) {
    const mapped = (coreMap[unit] || []).filter(sectionTitle => (videoHints[unit][i] || []).includes(sectionTitle));
    assert.equal(mapped.length, 1, 'Unit ' + (Number(unit)+1) + ' video "' + items[i][0] + '" must map to exactly one core lesson section');
  }
}
assert.ok(!html.includes('preferred[Math.min(videoIndex'), 'Unmatched videos must not be assigned to arbitrary lesson sections');
assert.ok(html.includes('const exactMatches=indices=>indices.filter(index=>hints.includes(sections[index][0]));'), 'Video placement must prefer exact lesson-title matches over broad keyword matches');
assert.ok(html.includes('class="bm-lesson-explanation-label"'), 'Each lesson must explicitly introduce the explanation after its matched teacher video');
const lessonRenderStart = html.indexOf('const renderLessonSection=');
const lessonRenderEnd = html.indexOf("};let h=", lessonRenderStart);
const lessonRenderer = html.slice(lessonRenderStart, lessonRenderEnd);
assert.ok(lessonRenderer.indexOf('bm-inline-video-group') < lessonRenderer.indexOf('bm-lesson-explanation-label') && lessonRenderer.indexOf('bm-lesson-explanation-label') < lessonRenderer.indexOf('lesson-body'), 'The video must precede the explanatory lesson notes');

assert.ok(html.includes('const officialVideoIndexByUnit = {'), 'Every unit must link to the corresponding complete official video index');
assert.ok(html.includes('class="bm-official-video-index"'), 'The complete video catalog must be visible in each unit reader');
assert.ok(html.includes('TNrDIujgaaQ') && html.includes('TF50qJpKOQ8') && html.includes('lyidod43fuU'), 'Unit 1 chemistry videos must match the teacher official index');
assert.ok(html.includes('YEPTAldmiAA') && html.includes('e5oL766FqCE') && html.includes('pUBTjJbnIxc'), 'Unit 2 cell structure videos must match the teacher official index');
for (const [unit, items] of Object.entries(videoRecommendations)) {
  assert.ok(Number(unit) >= 0 && Number(unit) < 25, 'Video recommendation maps outside the 25-unit curriculum: ' + unit);
  for (const [title, videoId, rationale, level] of items) {
    assert.ok(title && rationale && ['核心','延伸'].includes(level), 'Every video recommendation needs a title, study purpose, and level');
    assert.match(videoId, /^[A-Za-z0-9_-]{11}$/, 'Invalid YouTube video ID in unit ' + unit + ': ' + videoId);
  }
}
assert.ok(html.includes('https://www.youtube.com/@Captain670321'), 'The official Captain670321 channel must be linked from the course');
assert.ok(html.includes('https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD'), 'The teacher video index must be linked from the course');
assert.ok(html.includes('data-bm-video-id'), 'Curated videos must expose an in-page embed control');
assert.ok(html.includes('const inlineVideoSectionHints = {'), 'Every video must have a concept-to-section placement map');
assert.ok(html.includes('function getInlineVideoSectionIndex('), 'Video placement must resolve against the matching lesson section');
assert.ok(html.includes('const lessonVisualsByUnit = {'), 'Lesson-specific diagrams must be defined by concept');
assert.ok(html.includes('lessonVisualsByUnit[current]?.[section[0]]'), 'Lesson diagrams must render inside the matching concept section');
assert.ok(html.includes('CELL STRUCTURE · 細胞構造比較') && html.includes('FLUID MOSAIC MODEL · 磷脂雙層'), 'Cell and membrane units must include readable concept diagrams');
assert.ok(html.includes('class="bm-inline-video-group"'), 'Videos must render inside their corresponding lesson sections');
assert.ok(html.includes('class="bm-inline-video-player"'), 'Each inline video must have its own local player container');
assert.ok(!html.includes('bm-curated-video-study'), 'A separate bottom-of-chapter video recommendation section must not remain');
assert.ok(!html.includes('已擴充為超過 300 個專有名詞'), 'Promotional terminology-count annotations must not appear in the learning interface');
assert.ok(html.includes('youtube-nocookie.com/embed'), 'Curated videos must use privacy-enhanced YouTube embeds');
assert.ok(html.includes('CROSS-UNIT COMPARISON'), 'Cross-unit comparison cards must be rendered');
assert.ok(html.includes('Phosphodiester bond'), 'The glossary must define phosphodiester bond distinctly from ester bond');
assert.ok(!html.includes('磷酸二酯鍵（Ester bond）'), 'Phosphodiester linkage must never be mislabeled as an ester bond');
assert.ok(!html.includes('胺基可接受質（Substrate）子'), 'The amino-group proton wording must not contain the substrate mistranslation');


const interfaceCssV10Path = path.join(root, 'assets', 'biology-interface-v10.css');
assert.ok(fs.existsSync(interfaceCssV10Path), 'V10 interface stylesheet must exist');
const interfaceCssV10 = fs.readFileSync(interfaceCssV10Path, 'utf8');
for (const token of ['V10.4 · Teaching figures must be readable at lesson scale', '#reader .bio-figure svg', '#reader .bio-figure figcaption', 'grid-template-columns:minmax(0,1fr)']) {
  assert.ok(interfaceCssV10.includes(token), 'Teaching figure readability rules are missing: ' + token);
}

const interfaceCssPath = path.join(root, 'assets', 'biology-interface-v8.css');
assert.ok(fs.existsSync(interfaceCssPath), 'V8 interface stylesheet must exist');
assert.ok(html.includes('biology-interface-v8.css'), 'V8 interface stylesheet must be loaded by the production page');
const interfaceCss = fs.readFileSync(interfaceCssPath, 'utf8');
for (const token of ['.bm-home-editorial .bm-home-hero', '.bm-global-nav', '.reader', 'body.bm-dark', '@media(max-width:600px)', '@media(prefers-reduced-motion:reduce)']) {
  assert.ok(interfaceCss.includes(token), 'V8 interface layer is missing required design coverage: ' + token);
}

assert.match(html, /<!doctype html>/i, 'HTML5 doctype is required');
assert.match(html, /<html[^>]+lang="zh-Hant"/i, 'Document language must be declared');
assert.match(html, /name="viewport"/i, 'Responsive viewport metadata is required');
assert.match(html, /<title>[^<]+<\/title>/i, 'A document title is required');

const requiredIds = [
  'bm-study-desk', 'course', 'quiz', 'glossary',
  'bm4-lab', 'bm-learning-center', 'bm5-3d', 'bmAiEndpoint'
];
for (const id of requiredIds) {
  assert.ok(html.includes('id="' + id + '"'), 'Missing core feature entry point: ' + id);
}

const start = html.indexOf('const chapters = [');
assert.ok(start >= 0, 'Curriculum data array was not found');
const arrayStart = html.indexOf('[', start);
let bracketDepth = 0, braceDepth = 0, quote = null, escaped = false, lineComment = false, blockComment = false;
let objectStart = -1, arrayEnd = -1;
const chapterObjects = [], templateTick = String.fromCharCode(96);
for (let i = arrayStart; i < html.length; i++) {
  const c = html[i], n = html[i + 1];
  if (lineComment) { if (c === '\n') lineComment = false; continue; }
  if (blockComment) { if (c === '*' && n === '/') { blockComment = false; i++; } continue; }
  if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = null; continue; }
  if (c === '/' && n === '/') { lineComment = true; i++; continue; }
  if (c === '/' && n === '*') { blockComment = true; i++; continue; }
  if (c === '"' || c === "'" || c === templateTick) { quote = c; continue; }
  if (c === '[') { bracketDepth++; continue; }
  if (c === ']') { bracketDepth--; if (bracketDepth === 0) { arrayEnd = i; break; } continue; }
  if (bracketDepth === 1 && c === '{' && braceDepth === 0) objectStart = i;
  if (c === '{') braceDepth++;
  if (c === '}') { braceDepth--; if (bracketDepth === 1 && braceDepth === 0 && objectStart >= 0) { chapterObjects.push(html.slice(objectStart, i + 1)); objectStart = -1; } }
}
assert.ok(arrayEnd > arrayStart, 'Curriculum data array terminator was not found');
const chapterBlock = html.slice(start, arrayEnd + 1);
const unitCount = chapterObjects.length;
assert.equal(unitCount, 25, 'The runtime curriculum must contain exactly 25 top-level canonical units');
function matchingDelimiter(source, start, open, close) {
  let depth = 0, quote = null, escaped = false;
  for (let i = start; i < source.length; i++) {
    const c = source[i];
    if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'" || c === String.fromCharCode(96)) { quote = c; continue; }
    if (c === open) depth++;
    else if (c === close && --depth === 0) return i;
  }
  return -1;
}
function countSectionItems(arraySource) {
  let depth = 0, quote = null, escaped = false, count = 0;
  for (let i = 0; i < arraySource.length; i++) {
    const c = arraySource[i];
    if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'" || c === String.fromCharCode(96)) { quote = c; continue; }
    if (c === '[') { if (depth === 1) count++; depth++; }
    else if (c === ']') depth--;
  }
  return count;
}
const sectionCounts = chapterObjects.map((object, index) => {
  const match = /(?:sections|"sections")\s*:\s*\[/.exec(object);
  assert.ok(match, 'Unit ' + (index + 1) + ' must define core lesson sections');
  const start = match.index + match[0].lastIndexOf('[');
  const end = matchingDelimiter(object, start, '[', ']');
  assert.ok(end > start, 'Unit ' + (index + 1) + ' core section array must be valid');
  return countSectionItems(object.slice(start, end + 1));
});
const chapterDataEnd = html.indexOf('const englishToChinese = new Map();', arrayEnd);
const sectionPushPattern = /chapters\[(\d+)\]\.sections\.push\(/g;
for (const match of html.slice(arrayEnd + 1, chapterDataEnd).matchAll(sectionPushPattern)) {
  const absoluteOpen = arrayEnd + 1 + match.index + match[0].lastIndexOf('(');
  const absoluteEnd = matchingDelimiter(html, absoluteOpen, '(', ')');
  assert.ok(absoluteEnd > absoluteOpen, 'Section expansion call must be syntactically complete');
  const argument = html.slice(absoluteOpen + 1, absoluteEnd);
  const firstArray = argument.indexOf('[');
  if (firstArray < 0) continue;
  const isSpreadList = argument.slice(0, firstArray).includes('...');
  const listEnd = matchingDelimiter(argument, firstArray, '[', ']');
  if (isSpreadList) sectionCounts[Number(match[1])] += countSectionItems(argument.slice(firstArray, listEnd + 1));
  else sectionCounts[Number(match[1])]++;
}
sectionCounts.forEach((count, index) => assert.ok(count >= 10,
  'Unit ' + (index + 1) + ' must have at least ten detailed high-school core lesson sections; found ' + count));
console.log('Detailed high-school core depth verified:', sectionCounts.length, 'units; minimum sections per unit:', Math.min(...sectionCounts));

assert.match(html, /open\.href="\?unit="\+\(i\+1\)\+"#course"/, 'Every learning-center unit must open its corresponding course directly');
assert.match(html, /label\.className="name bm-lc-unit-title-link";label\.href="\?unit="\+\(i\+1\)\+"#course"/, 'Learning-center unit titles must be direct course links');
assert.match(html, /open\.href="\?unit="\+\(i\+1\)\+"#course"/, 'Learning-center action links must natively navigate to the selected unit');
assert.match(html, /label\.href="\?unit="\+\(i\+1\)\+"#course"/, 'Learning-center unit titles must natively navigate to the selected unit');
assert.match(html, /const chapterButton=document\.querySelectorAll\("#chapterList \.chapter"\)\[unit-1\];\s*if\(chapterButton\)chapterButton\.click\(\);/, 'Learning-center unit clicks must load the selected chapter immediately');
assert.match(html, /history\.replaceState\(null,"",target\.pathname\+target\.search\+target\.hash\);/, 'Learning-center unit clicks must update the deep-link URL without a full-page reload');

assert.match(html, /requestedUnit=new URLSearchParams\(location\.search\)\.get\("unit"\)/, 'Direct unit routes must activate the course panel on initial load');
assert.match(html, /const routeQuery=id==="course"\?location\.search:"";/, 'Panel navigation must preserve the selected unit query while the course is active');
assert.match(html, /高中課程掌握度｜25 個正式單元/, 'Learning center must prioritize the high-school curriculum');
assert.doesNotMatch(html, /23 個正式課程單元|0 \/ 23/, 'Stale 23-unit learning-center labels must not remain');
for (const concept of ['內共生學說與胞器起源','膜運輸蛋白與電化學梯度','細胞呼吸的階段與能量轉換','C3、C4 與 CAM 植物的碳固定策略','連鎖、互換與重組率','肺通氣與胸腔壓力變化','心動週期與心音','ADH、醛固酮與水鹽平衡','突觸傳遞與神經整合','適應性免疫與免疫記憶','哈溫平衡與族群遺傳','能量流與物質循環','圖表、統計與證據解讀','酸鹼值、緩衝液與生物分子官能基','細胞骨架與細胞連結','胞吞、胞吐與大分子運輸','ATP、氧化還原與代謝耦聯','光合色素、作用光譜與限制因子','有絲分裂與減數分裂的功能比較','非孟德爾遺傳與性聯性狀','重組 DNA 的確認與表現','呼吸中樞與化學感受調節','ABO、Rh 血型與輸血相容性','甲狀腺激素與鈣離子恆定','腎臟血流與濾過調節','感覺受器與訊號轉導','疫苗、免疫記憶與群體保護','月經週期與荷爾蒙變化','物種形成與生殖隔離','同源構造、同功構造與演化證據','研究結論與可重現性']) {
  assert.ok(html.includes(concept), 'Missing newly expanded high-school concept: ' + concept);
}
console.log('Curriculum units detected:', unitCount, 'and direct learning-center course links and expanded high-school concepts verified.');

const scriptPattern = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let inlineCount = 0;
for (const match of html.matchAll(scriptPattern)) {
  const attrs = match[1] || '';
  const source = match[2] || '';
  if (/\bsrc\s*=/.test(attrs) || !source.trim()) continue;
  if (/application\/(ld\+json|json)/i.test(attrs)) continue;
  new vm.Script(source, { filename: 'index.html:inline-script-' + (++inlineCount) });
}
assert.ok(inlineCount > 0, 'No inline JavaScript blocks were validated');
console.log('Inline JavaScript blocks syntax-checked:', inlineCount);
const advancedUnitAssignments = [...html.matchAll(/chapters\[(\d+)\]\.advancedSections=/g)].map(match => Number(match[1]));
assert.equal(advancedUnitAssignments.length, 25, 'Every course unit must have an optional advanced extension');
assert.match(html, /bm-advanced-learning/, 'Advanced learning disclosure panel must be rendered');
assert.match(html, /OPTIONAL ADVANCED STUDY/, 'Advanced content must remain optional and separate from the high-school core');
assert.match(html, /BIOLOGY OLYMPIAD/, 'Olympiad-specific content label must be present');
assert.match(html, /BEYOND HIGH SCHOOL/, 'Super-curriculum content label must be present');
assert.equal((html.match(/"track":"超修延伸"/g)||[]).length, 25, 'Every high-school unit must have a dedicated super-curriculum extension');
assert.equal((html.match(/"track":"生物奧林匹亞"/g)||[]).length, 25, 'Every high-school unit must have a dedicated Biology Olympiad extension');

console.log('Optional super-curriculum and Olympiad extensions detected across', advancedUnitAssignments.length, 'units.');
assert.match(html, /const coreExtensionQuestions=\[/, 'Balanced high-school diagnostic extension bank must be present');
assert.match(html, /coreExtensionQuestions.length!==75/, 'The balanced high-school extension bank must validate its expected 75 questions');
assert.match(html, /questions\.push\(\.\.\.coreExtensionQuestions\)/, 'Validated core questions must be included in the learning-center question bank');
assert.match(html, /function balancedQuestionSample\(indices,limit\)/, 'Mixed diagnostic sampling must balance question selection across units');
assert.match(html, /selected==="all"\?balancedQuestionSample\(/, 'All-units diagnostic must use stratified question sampling');
const learningScriptStartForSelectors = html.indexOf('<script id="bm-learning-center-script">');
const learningScriptEndForSelectors = html.indexOf('</script>', learningScriptStartForSelectors);
const learningScriptForSelectors = html.slice(learningScriptStartForSelectors, learningScriptEndForSelectors);
assert.doesNotMatch(learningScriptForSelectors, /\$\("#bmLc/, 'Learning-center ID helper must receive raw IDs rather than CSS selector strings');

assert.match(html, /unitFilter\.value="all"/, 'The learning-center diagnostic must default to the complete high-school curriculum');
assert.match(html, /unitFilter\.options\[i\+1\]\.textContent=units\[i\]\+" · "\+count\+" 題"/, 'Each unit selector option must disclose its actual built question count without an invented target');
assert.ok(html.indexOf('window.BMLearningQuestions=questions;') > html.indexOf('questions.push(...digestionBank.map'), 'The public question-bank export must include the digestion bank as well as the balanced core bank');
console.log('Balanced diagnostic extension verified: 75 additional core questions, per-unit counts, and all-units default.');

const localScriptPattern = /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
for (const match of html.matchAll(localScriptPattern)) {
  const src = match[1];
  if (/^(https?:)?\/\//i.test(src) || src.startsWith('data:')) continue;
  const clean = src.split('?')[0].split('#')[0];
  assert.ok(fs.existsSync(path.join(root, clean)), 'Missing local script asset: ' + clean);
}
console.log('Local script asset references verified.');
const localStylePattern = /<link\b[^>]*\bhref=["']([^"']+\.css(?:\?[^"']*)?)["'][^>]*>/gi;
for (const match of html.matchAll(localStylePattern)) {
  const href = match[1];
  if (/^(https?:)?\/\//i.test(href) || href.startsWith('data:')) continue;
  const clean = href.split('?')[0].split('#')[0];
  assert.ok(fs.existsSync(path.join(root, clean)), 'Missing local stylesheet asset: ' + clean);
}
assert.ok(html.includes('assets/biology-design-system.css'), 'V5 design system stylesheet must be linked');
console.log('Local stylesheet asset references verified.');
assert.ok(html.includes('HIGH SCHOOL FIRST') && html.includes('本單元學習目標') && html.includes('HIGH SCHOOL CORE'), 'High-school-first learning guide must be present');
console.log('High-school-first learning guide verified.');
console.log('Core feature entry points verified.');

const designPath = path.join(root, 'assets/biology-design-system.css');
assert.ok(fs.existsSync(designPath), 'V5 design system stylesheet must exist');
const design = fs.readFileSync(designPath, 'utf8');
for (const [pattern, message] of [
  [/--bm-page\s*:/, 'Design tokens must define the page surface'],
  [/--bm-green\s*:/, 'Design tokens must define the primary green'],
  [/\.bm-home-hero\s*\{/, 'Editorial homepage hero styles are required'],
  [/\.bm-home-grid\s*\{/, 'Responsive homepage navigation grid styles are required'],
  [/\.reader\s*\{/, 'Course reader styles are required'],
  [/body\.bm-dark/, 'Dark-mode styles are required'],
  [/:focus-visible/, 'Visible keyboard focus styles are required'],
  [/@media\s*\(max-width:\s*700px\)/, 'Mobile breakpoint styles are required'],
  [/@media\s*\(prefers-reduced-motion:\s*reduce\)/, 'Reduced-motion support is required'],
  [/@media\s*\(forced-colors:\s*active\)/, 'Forced-colors accessibility support is required']
]) assert.match(design, pattern, message);
console.log('Design-system tokens, responsive breakpoints, dark mode, and accessibility safeguards verified.');

const v8Path = path.join(root, 'assets/biology-interface-v8.css');
assert.ok(fs.existsSync(v8Path), 'V8 editorial design stylesheet must exist');
const v8 = fs.readFileSync(v8Path, 'utf8');
for (const [pattern, message] of [
  [/--v8-green\s*:/, 'V8 design tokens must define the primary green'],
  [/#bm-home-menu\.bm-home-editorial/, 'V8 homepage art direction must be present'],
  [/\.reader-top/, 'V8 course-reader surface styles must be present'],
  [/body\.bm-dark/, 'V8 dark-mode styles must be present'],
  [/@media\s*\(prefers-reduced-motion:\s*reduce\)/, 'V8 reduced-motion support is required'],
  [/@media\s*\(forced-colors:\s*active\)/, 'V8 forced-colors support is required']
]) assert.match(v8, pattern, message);
assert.ok(html.includes('assets/biology-interface-v8.css'), 'V8 design layer must be linked from the homepage');
console.log('V8 editorial design layer and accessibility safeguards verified.');



const chapterTitles = chapterObjects.map((chapter, index) => {
  const match = chapter.match(/["']?title["']?\s*:\s*["']([^"']+)["']/);
  assert.ok(match, 'Canonical curriculum unit ' + (index + 1) + ' must have a title');
  return match[1];
});
assert.equal(chapterTitles.length, 25, 'Chapter title parser must detect all 25 units');
assert.equal(chapterTitles[8], '植物的生殖、發育與世代交替', 'Unit 9 must be plant reproduction');
assert.equal(chapterTitles[9], '基因表現調控與表觀遺傳', 'Unit 10 must be gene regulation');
const digestionIndex = chapterTitles.indexOf('消化與營養吸收');
assert.equal(digestionIndex, 11, 'Digestion & Nutrient Absorption must remain curriculum unit 12 (zero-based index 11)');
assert.match(html, /classList\.toggle\("digestive-reader",current===11\)/, 'Digestive reader styling must follow the digestion unit');
assert.match(html, /if\(current===11\)\{h\+=`[\s\S]*?digestive-lab/, 'Digestive enzyme lab must render inside the digestion unit');
assert.match(html, /if\(current===11\)\{h\+=`[\s\S]*?digestive-route-lab/, 'Nutrient absorption route lab must render inside the digestion unit');
assert.match(html, /chapters\[11\]\.sections\.push/, 'Advanced digestion sections must extend the digestion chapter');
assert.match(html, /chapters\[11\]\.visual\s*=/, 'Digestive visual atlas must attach to the digestion chapter');
assert.match(html, /chapters\[11\]\.terms\.push\("Alimentary canal"/, 'Digestive terminology must attach to the digestion chapter');
assert.match(html, /const advancedFocus = \[\s*\[11,\[/, 'Advanced digestion curriculum must attach to the digestion chapter');
assert.doesNotMatch(html, /chapters\[13\]\.sections\.push\(\s*\[\s*["'](?:消化系統|小腸吸收|消化酵素)/, 'Digestive-specific sections must not leak into the circulatory chapter');
assert.match(html, /chapters\[13\]\.sections\.push\(\s*\[\s*["']心臟傳導系統/, 'Circulatory expansion must remain mapped to the circulatory chapter');
console.log('Digestion unit index, learning content, interactive labs, and visual atlas mapping verified.');


// Guard the legacy-to-canonical learning-center unit mapping.
// Question records and the learning center use the V8 25-unit canonical indices.
// V4 backups are shifted by two units from the insertion point before loading.
const learningCenterStart = html.indexOf('<script id="bm-learning-center-script">');
assert.ok(learningCenterStart >= 0, 'Learning-center script was not found');
const learningCenterEnd = html.indexOf('</script>', learningCenterStart);
assert.ok(learningCenterEnd > learningCenterStart, 'Learning-center script terminator was not found');
const learningCenterScript = html.slice(learningCenterStart, learningCenterEnd);
const unitMapSource = learningCenterScript.match(/const unitMap=[^;]+;/)?.[0];
const extractArrowBlock = (source, declaration) => {
  const start = source.indexOf(declaration);
  const open = source.indexOf('{', start);
  if (start < 0 || open < 0) return null;
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}' && --depth === 0) return source.slice(start, i + 1) + ';';
  }
  return null;
};
const migrateSource = extractArrowBlock(learningCenterScript, 'const migrateIndexed=source=>');
const remapSource = learningCenterScript.match(/const remapUnitIndexes=source=>Object\.fromEntries\([\s\S]*?\}\)\);/)?.[0];
assert.ok(unitMapSource && migrateSource && remapSource, 'Learning-center unit migration functions must be present');
const migrationSandbox = {};
vm.runInNewContext(
  unitMapSource + migrateSource + remapSource +
  ';globalThis.api={unitMap,migrateIndexed,remapUnitIndexes};',
  migrationSandbox
);
const { unitMap, migrateIndexed, remapUnitIndexes } = migrationSandbox.api;
for (const [legacyIndex, canonicalIndex] of [[0,0],[7,7],[8,8],[9,9],[10,10],[11,11],[21,21],[24,24]]) {
  assert.equal(unitMap(legacyIndex), canonicalIndex,
    'Legacy question unit ' + legacyIndex + ' must map to canonical unit ' + canonicalIndex);
}
const questionStart = learningCenterScript.indexOf('const questions=[');
assert.ok(questionStart >= 0, 'Learning-center diagnostic questions were not found');
const questionBlockEnd = learningCenterScript.indexOf('];', questionStart);
assert.ok(questionBlockEnd > questionStart, 'Learning-center diagnostic question list must terminate');
const questionBlock = learningCenterScript.slice(questionStart, questionBlockEnd);
const questionUnitIndexes = [...questionBlock.matchAll(/\{unit:(\d+),q:/g)].map(match => Number(match[1]));
assert.ok(questionUnitIndexes.length > 0, 'Diagnostic questions must include unit mappings');
for (const legacyIndex of questionUnitIndexes) {
  const canonicalIndex = unitMap(legacyIndex);
  assert.ok(canonicalIndex >= 0 && canonicalIndex < 25,
    'Diagnostic question maps outside the canonical curriculum: ' + legacyIndex + ' -> ' + canonicalIndex);
}
const v3Migration = migrateIndexed(remapUnitIndexes({8:1,9:1,21:1,22:1}));
for (const [legacyIndex, canonicalIndex] of [[8,10],[9,11],[21,23],[22,24]]) {
  assert.equal(v3Migration[String(canonicalIndex)], 1,
    'V3 learning data must migrate legacy unit ' + legacyIndex + ' to ' + canonicalIndex);
}
const v2RoundTrip = migrateIndexed(remapUnitIndexes({8:1,9:1,16:1,19:1,22:1}));
for (const canonicalIndex of [10,11,18,21,24]) {
  assert.equal(v2RoundTrip[String(canonicalIndex)], 1,
    'V2 backup migration must preserve canonical unit ' + canonicalIndex);
}
const inlineSelectionStart = html.indexOf('const inlineVideoSelectionByUnit = ');
const inlineSelectionEnd = html.indexOf(';\nfunction bmLessonTopic', inlineSelectionStart);
assert.ok(inlineSelectionStart >= 0 && inlineSelectionEnd > inlineSelectionStart, 'Every lesson must define a curated inline video selection');
const inlineSelection = JSON.parse(html.slice(inlineSelectionStart + 'const inlineVideoSelectionByUnit = '.length, inlineSelectionEnd));
assert.equal(Object.keys(inlineSelection).length, 25, 'Inline video selection must cover all 25 units');
for (const [unit, indexes] of Object.entries(inlineSelection)) {
  assert.equal(indexes.length, 3, 'Unit ' + (Number(unit)+1) + ' must show exactly three inline videos');
  assert.equal(new Set(indexes).size, indexes.length, 'Inline video indexes must not repeat within a unit');
  assert.ok(indexes.every(index => Number.isInteger(index) && index >= 0 && index < videoRecommendations[unit].length),
    'Inline video selection contains an invalid source index for unit ' + (Number(unit)+1));
}
assert.ok(html.includes('bm-level-button') && html.includes('bm-level-lv1'), 'Progressive learning depth controls must be implemented');
assert.ok(html.includes('bmSupportFilter') && html.includes('data-topic'), 'Supplementary topic filters must be implemented');
console.log('Learning-center diagnostic and V2/V3 backup unit mappings verified.');
