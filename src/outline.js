const HEADING_RE = /^(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$/;

/**
 * Extract ATX headings (# .. ######) from a Markdown string.
 * @param {string} markdown
 * @param {{ maxDepth?: number }} [options]
 * @returns {Array<{ level: number, text: string, line: number }>}
 */
export function extractHeadings(markdown, options = {}) {
  const maxDepth = options.maxDepth ?? 6;
  const lines = String(markdown).split(/\r?\n/);
  const headings = [];

  for (let i = 0; i < lines.length; i += 1) {
    const match = HEADING_RE.exec(lines[i]);
    if (!match) continue;
    const level = match[1].length;
    if (level > maxDepth) continue;
    const text = match[2].trim();
    if (!text) continue;
    headings.push({ level, text, line: i + 1 });
  }

  return headings;
}

/**
 * Format headings into an indented bullet list.
 * @param {Array<{ level: number, text: string, line: number }>} headings
 * @returns {string}
 */
export function formatOutline(headings) {
  return headings
    .map((heading) => `${'  '.repeat(heading.level - 1)}- ${heading.text}`)
    .join('\n');
}
