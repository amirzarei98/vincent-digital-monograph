import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = readFileSync(path.join(root, 'src/data/exhibitionData.js'), 'utf8');
const refs = [...new Set(data.match(/assets\/[A-Za-z0-9_./-]+/g) ?? [])].sort();
const expected = 27;
const failures = [];

const headerTest = {
  '.webp': (buffer) =>
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP',
  '.wav': (buffer) =>
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WAVE',
  '.svg': (buffer) => buffer.toString('utf8', 0, 256).includes('<svg'),
};

function checkFile(relativePath, base = path.join(root, 'public')) {
  const file = path.join(base, relativePath);
  if (!existsSync(file)) {
    failures.push(`${relativePath}: missing`);
    return;
  }
  if (statSync(file).size === 0) {
    failures.push(`${relativePath}: empty file`);
    return;
  }
  const extension = path.extname(file).toLowerCase();
  const test = headerTest[extension];
  if (test && !test(readFileSync(file))) {
    failures.push(`${relativePath}: invalid ${extension} header`);
  }
}

refs.forEach((relativePath) => checkFile(relativePath));

if (refs.length !== expected) {
  failures.push(`expected ${expected} referenced assets, found ${refs.length}`);
}

const creditsPath = path.join(root, 'public/assets/biography/credits.json');
if (!existsSync(creditsPath)) {
  failures.push('assets/biography/credits.json: missing');
} else {
  try {
    const credits = JSON.parse(readFileSync(creditsPath, 'utf8'));
    if (!Array.isArray(credits.images) || credits.images.length === 0) {
      failures.push('assets/biography/credits.json: images[] missing');
    }
    if (!credits.provenance) {
      failures.push('assets/biography/credits.json: provenance note missing');
    }
    (credits.images ?? []).forEach((image) => {
      if (!image.file) {
        failures.push('assets/biography/credits.json: image missing file field');
        return;
      }
      checkFile(`assets/biography/${image.file}`);
    });
  } catch (error) {
    failures.push(`assets/biography/credits.json: invalid JSON (${error.message})`);
  }
}

if (failures.length > 0) {
  console.error(`Asset verification failed (${failures.length}):`);
  failures.forEach((failure) => console.error(` - ${failure}`));
  process.exitCode = 1;
} else {
  const groups = refs.reduce((result, relativePath) => {
    const group = relativePath.split('/')[1];
    result[group] = (result[group] ?? 0) + 1;
    return result;
  }, {});
  const summary = Object.entries(groups)
    .map(([group, count]) => `${group} ${count}`)
    .join(', ');
  console.log(`Verified ${refs.length} referenced assets: ${summary}.`);
  console.log('All files exist with valid signatures; biography credits include provenance.');
}
