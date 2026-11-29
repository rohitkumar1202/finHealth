import { mkdir, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const source = 'Dashboard.html';
const targetDir = 'www';
if (!existsSync(source)) {
  console.error('Dashboard.html was not found at the repository root.');
  process.exit(1);
}

await mkdir(targetDir + '/dashboard_data', { recursive: true });
await copyFile(source, targetDir + '/index.html');
const demoData = 'dashboard_data/dashboard_data.json';
if (existsSync(demoData)) {
  await copyFile(demoData, targetDir + '/dashboard_data/dashboard_data.json');
  console.log('Bundled demo snapshot at www/dashboard_data/dashboard_data.json');
} else {
  console.warn('No dashboard_data/dashboard_data.json found; app will rely on browser storage or manual import.');
}
console.log('Prepared www/index.html from Dashboard.html');
