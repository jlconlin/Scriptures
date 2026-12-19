# Line upon Line

A Latter-day Saint scripture study site: scripture text with sourced commentary, one book at a time, at <https://scriptures.conlin.io>.

Each chapter page shows the King James text with notes on selected phrases (word meanings, context, imagery, witnesses of Christ, related scriptures, latter-day prophets, literary structure, and Book of Mormon comparisons), along with the historical setting, the thread that ties the chapter together, a plain-words paraphrase, a closing look at how the chapter points to Christ, and where to explore next. Guides and theme pages cover topics that span many chapters. The site is written for a thoughtful reader who is not a biblical specialist: it takes scholarship seriously and stays grounded in Latter-day Saint belief.

## Layout

- `content/` — the writing: one directory per book (`<book>/chapters/*.yaml`, `guides/`, `themes/`, `evidence/`, and the book's project notes), the About page, and the shared bibliography (`sources.yaml`).
- `data/` — scripture text: `kjv/<book>.json` for every book on the site, and the Book of Mormon verses that differ from Isaiah's.
- `src/` — templates, styles, and scripts for the site, and its MCP server (`src/mcp/`, `src/worker.mjs`), which lets an AI assistant look up the commentary and its sources at `/mcp`.
- `scripts/` — the build, a local preview server, the checks, and the research tools the writing agents use (`DEVELOPMENT.md`).
- `dist/` — the generated site (not committed).

## Building

Requires Node 20 or later.

```sh
npm install
npm run build     # writes a static site to dist/
npm run dev       # preview at http://localhost:4321, including books still in preview
```

`npm run build` makes the live site, which leaves out any book whose `book.yaml` says `status: preview`. `PREVIEW=1 npm run build` includes them.

The output is a plain static site that any web server can host. Configure the server to serve `404.html` for missing paths.

## Contributing to the content

[STANDARDS.md](STANDARDS.md) explains how the commentary is written and sourced; [AUTHORING.md](AUTHORING.md) says how a book is written and lists the other project files; `node scripts/status.mjs` prints where each book stands. [DEVELOPMENT.md](DEVELOPMENT.md) covers the code.

## License

The code is MIT-licensed, the commentary (`content/`) is CC BY-SA 4.0, and the KJV text is public domain. See [LICENSE](LICENSE) for details. This is not an official publication of The Church of Jesus Christ of Latter-day Saints.
