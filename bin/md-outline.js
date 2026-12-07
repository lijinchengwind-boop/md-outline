#!/usr/bin/env node
import fs from 'node:fs';
import { extractHeadings, formatOutline } from '../src/outline.js';

function printUsage(stream = process.stdout) {
  stream.write(
    [
      'Usage: md-outline [options] <file>',
      '',
      'Options:',
      '  --max-depth <1-6>  Maximum heading level to include (default: 6)',
      '  -h, --help         Show this help message',
      '',
      'Pass "-" as <file> to read Markdown from stdin.',
      '',
    ].join('\n'),
  );
}

function parseArgs(argv) {
  let maxDepth = 6;
  let filePath = null;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      return { help: true };
    }
    if (arg === '--max-depth') {
      const raw = argv[i + 1];
      const parsed = Number(raw);
      if (!raw || !Number.isInteger(parsed) || parsed < 1 || parsed > 6) {
        throw new Error(`Invalid --max-depth value: ${raw ?? '(missing)'}`);
      }
      maxDepth = parsed;
      i += 1;
      continue;
    }
    if (arg.startsWith('-') && arg !== '-') {
      throw new Error(`Unknown option: ${arg}`);
    }
    if (filePath !== null) {
      throw new Error(`Unexpected extra argument: ${arg}`);
    }
    filePath = arg;
  }

  if (!filePath) {
    throw new Error('Missing input file path.');
  }

  return { help: false, maxDepth, filePath };
}

try {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printUsage(process.stdout);
    process.exit(0);
  }

  const content =
    options.filePath === '-'
      ? fs.readFileSync(0, 'utf8')
      : fs.readFileSync(options.filePath, 'utf8');

  const headings = extractHeadings(content, { maxDepth: options.maxDepth });
  const output = formatOutline(headings);
  if (output) {
    process.stdout.write(`${output}\n`);
  }
} catch (error) {
  process.stderr.write(`Error: ${error.message}\n`);
  printUsage(process.stderr);
  process.exit(1);
}
