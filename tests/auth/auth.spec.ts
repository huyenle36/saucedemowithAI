import { test, expect } from '../../fixtures/demo-page-fixture';

test.describe('[SAUCEDEMO] Authentication & Login', () => {
  test('[SAUCEDEMO][TC_001] Login with valid credentials', async ({ loginPage, inventoryPage }) => {
    // Step 1: Navigate to login page and verify form elements
    await loginPage.navigateToLoginPage();
    expect(await loginPage.isUsernameFieldVisible()).toBeTruthy();
    expect(await loginPage.isPasswordFieldVisible()).toBeTruthy();
    expect(await loginPage.isLoginButtonVisible()).toBeTruthy();

    // Step 2: Enter valid credentials
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');

    // Step 3: Click login and verify navigation
    await loginPage.clickLoginButton();
    await inventoryPage.waitForInventoryPageToLoad();
  });

  test('[SAUCEDEMO][TC_002] Login with invalid credentials', async ({ loginPage }) => {
    // Step 1: Navigate to login page
    await loginPage.navigateToLoginPage();

    // Step 2: Enter invalid credentials
    await loginPage.enterUsername('invalid_user');
    await loginPage.enterPassword('wrong_password');

    // Step 3: Click login
    await loginPage.clickLoginButton();

    // Step 4: Verify error message
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Username and password do not match');
  });

  test('[SAUCEDEMO][TC_003] Login with locked out user', async ({ loginPage }) => {
    // Step 1: Navigate to login page
    await loginPage.navigateToLoginPage();

    // Step 2: Enter locked_out_user credentials
    await loginPage.enterUsername('locked_out_user');
    await loginPage.enterPassword('secret_sauce');

    // Step 3: Click login
    await loginPage.clickLoginButton();

    // Step 4: Verify error message for locked account
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('locked out');
  });

  test('[SAUCEDEMO][TC_004] Login with empty credentials', async ({ loginPage }) => {
    // Step 1: Navigate to login page
    await loginPage.navigateToLoginPage();

    // Step 2: Click login without entering credentials
    await loginPage.clickLoginButton();

    // Step 3: Verify error message
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Username is required');
  });
});