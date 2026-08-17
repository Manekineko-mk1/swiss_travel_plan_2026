import { expect, test } from '@playwright/test';

test('Route renders at the approved desktop viewport', async ({ page }) => {
  await page.goto('/');
  const route = page.locator('#route');
  await route.getByRole('heading', { name: 'Trip Route' }).waitFor();
  await expect(route).toHaveScreenshot('route-section.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
  await route.screenshot({ path: 'tests/visual/route-latest.png', animations: 'disabled' });
});

test('Route intentionally recomposes into vertical timelines on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const route = page.locator('#route');
  await expect(route).toHaveScreenshot('route-mobile.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
  await route.screenshot({ path: 'tests/visual/route-mobile-latest.png', animations: 'disabled' });
});

test('Route retains its hierarchy in the dark theme', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Dark' }).click();
  const route = page.locator('#route');
  await expect(route).toHaveScreenshot('route-dark.png', {
    animations: 'disabled',
    maxDiffPixelRatio: 0.01,
  });
  await route.screenshot({ path: 'tests/visual/route-dark-latest.png', animations: 'disabled' });
});

test('Route exposes the expected internal chapter navigation', async ({ page }) => {
  await page.goto('/');
  const route = page.locator('#route');
  await expect(route.getByRole('link')).toHaveCount(4);
  await expect(route.getByRole('link', { name: /Jump to section.*Stoos/ })).toHaveAttribute('href', '#stoos');
});
