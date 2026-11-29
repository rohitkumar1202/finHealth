import { readFile, writeFile, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

const html = await readFile('Dashboard.html', 'utf8');
const openTag = html.indexOf('<script>');
if (openTag < 0) {
  console.error('Could not locate the main inline application script.');
  process.exit(1);
}
const start = openTag + '<script>'.length;
const end = html.indexOf('</script>', start);
if (end < 0) {
  console.error('Could not locate the closing script tag.');
  process.exit(1);
}
const temp = '.pfip-inline-check.cjs';
try {
  await writeFile(temp, html.slice(start, end), 'utf8');
  const result = spawnSync(process.execPath, ['--check', temp], { stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
} finally {
  await rm(temp, { force: true });
}
