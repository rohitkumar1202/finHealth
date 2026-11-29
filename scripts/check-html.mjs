import { readFile, writeFile, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

const html = await readFile('Dashboard.html', 'utf8');
const match = html.match(/<script>\\s*([\\s\\S]*?)<\\/script>/i);
if (!match) {
  console.error('Could not locate the main inline application script.');
  process.exit(1);
}
const temp = '.pfip-inline-check.cjs';
try {
  await writeFile(temp, match[1], 'utf8');
  const result = spawnSync(process.execPath, ['--check', temp], { stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
} finally {
  await rm(temp, { force: true });
}
