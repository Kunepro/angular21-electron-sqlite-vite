import { _electron as electron, expect, test } from '@playwright/test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('opens the Electron shell and renderer', async () => {
  const userDataPath = mkdtempSync(join(tmpdir(), 'nimlat-e2e-'));
  const electronApp = await electron.launch({
    args: ['.'],
    env: {
      ...process.env,
      ELECTRON_RENDERER_URL: 'http://localhost:4200',
      NIMLAT_USER_DATA_PATH: userDataPath,
    },
  });

  try {
    const window = await electronApp.firstWindow();

    await expect(window).toHaveTitle('Nimlat');
    await expect(window.locator('nim-root h1')).toContainText('Hello, nimlat');
  } finally {
    await electronApp.close();
    rmSync(userDataPath, { recursive: true, force: true });
  }
});
