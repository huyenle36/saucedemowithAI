import { test, expect } from '../../fixtures/demo-page-fixture';

test.describe('[SAUCEDEMO] Special User Accounts', () => {
  test('[SAUCEDEMO][TC_020] Problem user login', async ({ loginPage, inventoryPage }) => {
    // Step 1: Login with problem_user
    await loginPage.login('problem_user', 'secret_sauce');

    // Step 2: Verify login is successful
    await inventoryPage.waitForInventoryPageToLoad();
    // Note: This user may display products with visual glitches
  });

  test('[SAUCEDEMO][TC_021] Performance glitch user login', async ({ loginPage, inventoryPage }) => {
    // Step 1: Login with performance_glitch_user
    await loginPage.login('performance_glitch_user', 'secret_sauce');

    // Step 2: Verify login (may be slower)
    await inventoryPage.page.waitForTimeout(2000);
    await inventoryPage.waitForInventoryPageToLoad();
  });

  test('[SAUCEDEMO][TC_022] Error user login', async ({ loginPage, inventoryPage }) => {
    // Step 1: Login with error_user
    await loginPage.login('error_user', 'secret_sauce');

    // Step 2: Verify login is successful
    await inventoryPage.waitForInventoryPageToLoad();
    // Note: This user may trigger intentional errors
  });

  test('[SAUCEDEMO][TC_023] Visual user login', async ({ loginPage, inventoryPage }) => {
    // Step 1: Login with visual_user
    await loginPage.login('visual_user', 'secret_sauce');

    // Step 2: Verify login is successful
    await inventoryPage.waitForInventoryPageToLoad();
    // This user is ideal for visual regression testing
  });
});