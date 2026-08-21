import { test, expect } from '@playwright/test';

test.describe('Zürich section', () => {
  test('matches the desktop chapter composition', async ({ page }) => {
    await page.goto('/#zurich');
    const section = page.locator('#zurich');
    await expect(section).toBeVisible();
    await expect(section).toHaveScreenshot('zurich-section-desktop.png', { animations: 'disabled' });
  });

  test('recomposes into a readable mobile chapter', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#zurich');
    await expect(page.locator('#zurich')).toHaveScreenshot('zurich-section-mobile.png', { animations: 'disabled' });
  });

  test('keeps the chapter legible in dark theme', async ({ page }) => {
    await page.goto('/#zurich');
    await page.evaluate(() => document.documentElement.dataset.theme = 'dark');
    await expect(page.locator('#zurich')).toHaveScreenshot('zurich-section-dark.png', { animations: 'disabled' });
  });

  test('provides Google Maps handoffs for the hotel area and POIs', async ({ page }) => {
    await page.goto('/#zurich');
    await expect(page.locator('#zurich').getByText('Day 1 - Sep 12 - Arrival')).toBeVisible();
    await expect(page.locator('#zurich').getByText('Read-only sample')).toHaveCount(0);
    await expect(page.getByText('≈ 30 min walk')).toBeVisible();
    await expect(page.getByText('Hotel', { exact: true })).toBeVisible();
    const poiLinks = page.locator('#zurich [aria-label="Zürich points of interest"] a');
    await expect(poiLinks).toHaveCount(5);
    await expect(poiLinks.first()).toHaveAttribute('href', /google\.com\/maps\/search\/\?api=1&query=/);
    await expect(page.locator('#zurich').getByRole('link', { name: 'Open this area in Google Maps' })).toHaveAttribute('target', '_blank');
  });
});
