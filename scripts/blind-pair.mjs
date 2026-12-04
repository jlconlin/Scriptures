#!/usr/bin/env node
// Blind copies for the pair reader (PAGES.md, “Rewriting a page that exists”):
// node scripts/blind-pair.mjs <path of the page> <commit holding the old page> <out dir> <key dir>
// Writes <out>/A.md and <out>/B.md (front matter and [@…] marks removed, order random) and the key to <key dir>/<name>.key.
import { execSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { basename } from 'node:path'
const [path, commit, out, keyDir] = process.argv.slice(2)
if (!keyDir) { console.error('usage: blind-pair.mjs <page path> <commit> <out dir> <key dir>'); process.exit(1) }
const strip = s => s.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/\[@[^\]]*\]/g, '')
const oldPage = strip(execSync(`git show ${commit}:${path}`, { encoding: 'utf8', maxBuffer: 1e8 }))
const newPage = strip(readFileSync(path, 'utf8'))
const newIsA = Math.random() < 0.5
mkdirSync(out, { recursive: true }); mkdirSync(keyDir, { recursive: true })
writeFileSync(`${out}/A.md`, newIsA ? newPage : oldPage)
writeFileSync(`${out}/B.md`, newIsA ? oldPage : newPage)
writeFileSync(`${keyDir}/${basename(path, '.md')}.key`, `new=${newIsA ? 'A' : 'B'}\n`)
console.log(`${basename(path)}: blind pair written to ${out}`)
