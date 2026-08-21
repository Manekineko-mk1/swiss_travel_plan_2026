import { expect, test } from '@playwright/test';

test.describe('Interlaken–Jungfrau Region section', () => {
  test('matches the desktop chapter composition', async ({ page }) => {
    await page.goto('/#jungfrau');
    const section = page.locator('#jungfrau');
    await expect(section).toBeVisible();
    await expect(section.getByRole('heading', { name: 'Jungfrau Region Itinerary' })).toBeVisible();
    await expect(section.getByText('Weather-Flex Day Plan')).toHaveCount(0);
    await expect(section).toHaveScreenshot('jungfrau-section-desktop.png', { animations: 'disabled' });
  });

  test('recomposes into a readable mobile chapter', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#jungfrau');
    await expect(page.locator('#jungfrau')).toHaveScreenshot('jungfrau-section-mobile.png', { animations: 'disabled' });
  });

  test('keeps the chapter legible in dark theme', async ({ page }) => {
    await page.goto('/#jungfrau');
    await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
    await expect(page.locator('#jungfrau')).toHaveScreenshot('jungfrau-section-dark.png', { animations: 'disabled' });
  });

  test('exposes regional map and planning links', async ({ page }) => {
    await page.goto('/#jungfrau');
    const section = page.locator('#jungfrau');
    await expect(section.getByRole('heading', { name: 'Jungfrau Region Itinerary' })).toBeVisible();
    await expect(section.getByText('Day 1 - Sep 15 - Arrival')).toBeVisible();
    await expect(section.getByRole('application', { name: /Interactive Jungfrau region map/ })).toBeVisible();
    await expect(section.getByText('Half Fare + 4-Day Jungfrau Pass', { exact: true })).toBeVisible();
    await expect(section.getByRole('link', { name: 'Open in Google Maps' }).first()).toHaveAttribute('target', '_blank');
    await expect(section.getByRole('link', { name: /Jungfraujoch/ }).first()).toHaveAttribute('target', '_blank');
  });
});
