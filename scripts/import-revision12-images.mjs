#!/usr/bin/env node
// Usage: node scripts/import-revision12-images.mjs /path/to/wangsimni-deluxe-double
// Originals remain outside the repository. Numeric filename order is preserved.
// sharp drops EXIF on output, including the GPS position in the phone originals.
import { readdir, mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
const source = process.argv[2];
if (!source) throw new Error('Provide the directory containing the deluxeDoubleRoom photos.');
const output = path.resolve('public/images/revision-12');
await mkdir(output, { recursive: true });
const files = (await readdir(source)).filter(n => /\.jpe?g$/i.test(n)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
if (files.length !== 3) throw new Error(`Expected 3 JPGs, found ${files.length}`);
const manifest = [];
for (const [i, file] of files.entries()) {
  const input = path.join(source, file);
  const name = `wangsimni-deluxe-double-${i + 1}.jpg`;
  const info = await sharp(input).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(output, name));
  manifest.push({ source: file, output: `/images/revision-12/${name}`, width: info.width, height: info.height, originalBytes: (await stat(input)).size, bytes: info.size });
}
await mkdir('docs/revision-12', { recursive: true });
await writeFile('docs/revision-12/images.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(manifest);
