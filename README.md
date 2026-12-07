# md-outline

A tiny zero-dependency CLI tool that reads a Markdown file and prints its heading outline.

## Requirements

- Node.js 18 or later

## Usage

Run directly with Node.js:

```bash
node bin/md-outline.js README.md
```

Limit the maximum heading depth:

```bash
node bin/md-outline.js --max-depth 2 README.md
```

Read from standard input:

```bash
cat README.md | node bin/md-outline.js -
```

### Example Output

```text
- md-outline
  - Requirements
  - Usage
    - Example Output
  - Development
  - License
```

## Development

Run the test suite:

```bash
npm test
```

## License

MIT
