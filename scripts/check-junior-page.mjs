import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = fs.readFileSync('junior.html', 'utf8');
assert.match(html, /<!doctype html>/i, 'Junior page must use HTML5 doctype');
assert.match(html, /<html lang="zh-Hant">/, 'Junior page language must be declared');
assert.match(html, /<meta name="viewport"/, 'Responsive viewport metadata is required');
assert.match(html, /<title>Junior Advanced Biology/, 'Junior page title is required');

for (const id of ['pathway','dna','cell','transport','dnaFeedback','organelleInfo','leftCount','rightCount','checkQuiz','quizFeedback']) {
  assert.ok(html.includes('id="' + id + '"'), 'Missing junior learning feature: ' + id);
}
for (const base of ['A','T','G','C']) {
  assert.ok(html.includes('data-base="' + base + '"'), 'Missing DNA base control: ' + base);
}
for (const org of ['nucleus','mito','ribosome','membrane','er']) {
  assert.ok(html.includes('data-org="' + org + '"'), 'Missing cell structure control: ' + org);
}
assert.match(html, /G:\{mate:"C",name:"胞嘧啶 Cytosine",bond:3\}/, 'G must pair with C and be identified as cytosine');
assert.match(html, /C:\{mate:"G",name:"鳥嘌呤 Guanine",bond:3\}/, 'C must pair with G and be identified as guanine');
assert.match(html, /A:\{mate:"T",name:"胸腺嘧啶 Thymine",bond:2\}/, 'A must pair with T using two hydrogen bonds');
assert.match(html, /T:\{mate:"A",name:"腺嘌呤 Adenine",bond:2\}/, 'T must pair with A using two hydrogen bonds');

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
assert.ok(scripts.length, 'Junior page must include its interaction script');
for (const [i, source] of scripts.entries()) new vm.Script(source, { filename: 'junior.html:inline-' + i });

assert.match(html, /aria-label="主要導覽"/, 'Primary navigation must be labelled');
assert.match(html, /aria-live="polite"/, 'Interactive feedback must be announced');
assert.match(html, /:focus-visible/, 'Keyboard focus style is required');
assert.match(html, /prefers-reduced-motion:\s*reduce/, 'Reduced-motion support is required');
assert.match(html, /@media\(max-width:520px\)/, 'Mobile layout breakpoint is required');

console.log('Junior learning page validated: structure, DNA terminology, interaction hooks, accessibility, and responsive safeguards.');
