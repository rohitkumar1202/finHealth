import { mkdir, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const source = 'Dashboard.html';
const targetDir = 'www';
const target = targetDir + '/index.html';

if (!existsSync(source)) {
  console.error('Dashboard.html was not found at the repository root.');
  process.exit(1);
}

await mkdir(targetDir, { recursive: true });
await copyFile(source, target);
console.log('Prepared ' + target + ' from ' + source);
console.log('Note: user backup JSON files are intentionally not copied into the mobile app bundle.');
