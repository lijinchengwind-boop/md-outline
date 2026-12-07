import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { extractHeadings, formatOutline } from '../src/outline.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const cliPath = path.join(repoRoot, 'bin', 'md-outline.js');
const readmePath = path.join(repoRoot, 'README.md');

test('extractHeadings and formatOutline handle nested headings and maxDepth', () => {
  const sample = [
    '# Project Title',
    '',
    'Intro paragraph.',
    '## Installation',
    '### Prerequisites',
    '## Usage ##',
  ].join('\n');

  const headings = extractHeadings(sample, { maxDepth: 2 });
  assert.deepEqual(headings, [
    { level: 1, text: 'Project Title', line: 1 },
    { level: 2, text: 'Installation', line: 4 },
    { level: 2, text: 'Usage', line: 6 },
  ]);

  assert.equal(
    formatOutline(headings),
    ['- Project Title', '  - Installation', '  - Usage'].join('\n'),
  );
});

test('CLI prints outline for README.md', () => {
  const output = execFileSync(process.execPath, [cliPath, '--max-depth', '2', readmePath], {
    encoding: 'utf8',
  });
  assert.match(output, /^- md-outline$/m);
  assert.match(output, /^  - Usage$/m);
});
