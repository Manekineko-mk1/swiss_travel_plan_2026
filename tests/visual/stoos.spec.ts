import { test, expect } from '@playwright/test';

test.describe('Stoos section', () => {
  test('matches the desktop chapter composition', async ({ page }) => {
    await page.goto('/#stoos');
    const section = page.locator('#stoos');
    await expect(section).toBeVisible();
    await expect(section.getByRole('heading', { name: 'Your mountain day in Stoos' })).toBeVisible();
    await expect(section).toHaveScreenshot('stoos-section-desktop.png', { animations: 'disabled' });
  });

  test('recomposes into a readable mobile chapter', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#stoos');
    await expect(page.locator('#stoos')).toHaveScreenshot('stoos-section-mobile.png', { animations: 'disabled' });
  });

  test('keeps the chapter legible in dark theme', async ({ page }) => {
    await page.goto('/#stoos');
    await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
    await expect(page.locator('#stoos')).toHaveScreenshot('stoos-section-dark.png', { animations: 'disabled' });
  });

  test('exposes the operational links and split plan', async ({ page }) => {
    await page.goto('/#stoos');
    const section = page.locator('#stoos');
    await expect(section.getByText('Jesse', { exact: true })).toBeVisible();
    await expect(section.getByText('Family', { exact: true })).toBeVisible();
    await expect(section.getByRole('link', { name: /Open Stoos in Google Maps/ }).first()).toHaveAttribute('target', '_blank');
    await expect(section.getByRole('link', { name: /Weather & webcams/ })).toHaveAttribute('href', /stoos\.ch/);
  });
});
