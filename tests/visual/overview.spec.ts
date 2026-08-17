import { expect, test } from '@playwright/test';

test('Overview renders at the approved desktop viewport', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('heading', { name: 'Trip Route Overview' }).waitFor();
  await expect(page).toHaveTitle(/Swiss Journey/);
  await expect(page.locator('#overview')).toHaveScreenshot('overview-section.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
  await page.locator('#overview').screenshot({ path: 'tests/visual/overview-latest.png', animations: 'disabled' });
});

test('Overview intentionally recomposes on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#overview')).toHaveScreenshot('overview-mobile.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
  await page.locator('#overview').screenshot({ path: 'tests/visual/overview-mobile-latest.png', animations: 'disabled' });
});

test('theme choice persists and the Overview has a dark treatment', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('#overview')).toHaveScreenshot('overview-dark.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
  await page.locator('#overview').screenshot({ path: 'tests/visual/overview-dark-latest.png', animations: 'disabled' });
});
