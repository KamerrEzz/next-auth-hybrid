import { test, expect } from '@playwright/test';

test.describe('Smoke', () => {
  test('el login responde 200 sin backend', async ({ page }) => {
    const response = await page.goto('/login');
    expect(response).not.toBeNull();
    expect(response!.status()).toBe(200);

    await expect(page.getByRole('link', { name: /google/i })).toBeVisible();
  });
});
