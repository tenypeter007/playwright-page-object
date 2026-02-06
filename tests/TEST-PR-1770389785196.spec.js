const { test, expect } = require('@playwright/test');

test.describe('Test Suite', () => {
  test('TC001 - Verify homepage loads', async ({ page }) => {
    // Step 1: Open browser (handled by Playwright)
    // Browser opens automatically with page fixture
    
    // Step 2: Go to homepage
    await page.goto('/');
    
    // Verify homepage loads successfully
    await expect(page).toHaveURL(/.*\//);
    await expect(page).toHaveTitle(/.+/);
  });
});