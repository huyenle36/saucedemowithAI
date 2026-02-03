import { test } from '@playwright/test';

test.describe('Seed Tests', () => {
  test('navigate to saucelabs', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });
});