import { test, expect } from '@playwright/test';

test.describe('eight-door walk', () => {
  test('a first visit starts at the hall and walks door 1', async ({ page }) => {
    await page.goto('/walk');
    await expect(page.getByRole('heading', { name: /hall of thresholds/i })).toBeVisible();
    await page.getByRole('link', { name: /begin at the first door/i }).click();
    await expect(page.getByRole('heading', { name: /the beginning/i })).toBeVisible();
    await expect(page.getByText(/why this path was unlikely/i)).toBeVisible();
    await expect(page.getByText(/a messy start is the easy one/i)).toBeVisible();

    await page.getByRole('button', { name: /expansion rate/i }).click();
    await expect(page.getByRole('region', { name: /expansion rate/i })).toBeVisible();
    await page.getByRole('button', { name: /close this room/i }).click();
    await expect(page.getByRole('region', { name: /expansion rate/i })).toHaveCount(0);

    await expect(page.getByText(/if this had failed/i).first()).toBeVisible();
    await page.getByRole('button', { name: /cross this door/i }).click();
    await expect(page.getByRole('heading', { name: /quarks to atoms/i })).toBeVisible();
  });

  test('a locked door returns a first-time visitor to the first door', async ({ page }) => {
    await page.goto('/walk/04');
    await expect(page.getByRole('heading', { name: /the beginning/i })).toBeVisible();
  });

  test('the existing descent still starts from the index', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /begin the descent/i }).click();
    await expect(page.locator('.hifi-frame')).toBeVisible();
    await expect(page.getByRole('heading', { name: /the beginning/i })).toBeVisible();
  });
});
