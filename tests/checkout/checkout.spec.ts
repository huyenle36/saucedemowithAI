import { test, expect } from '../../fixtures/demo-page-fixture';

test.describe('[SAUCEDEMO] Checkout & Order Completion', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    // Pre-condition: Login and add item to cart
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.waitForInventoryPageToLoad();
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await cartPage.waitForCartPageToLoad();
  });

  test('[SAUCEDEMO][TC_014] Complete checkout flow', async ({ cartPage, checkoutPage, checkoutOverviewPage, checkoutCompletePage }) => {
    // Step 1: Click checkout
    await cartPage.clickCheckout();
    await checkoutPage.waitForCheckoutStepOneToLoad();

    // Step 2: Fill checkout form
    await checkoutPage.proceedToCheckoutOverview('John', 'Doe', '12345');
    await checkoutOverviewPage.waitForCheckoutStepTwoToLoad();

    // Step 3: Verify checkout overview
    const paymentInfo = await checkoutOverviewPage.getPaymentInfo();
    expect(paymentInfo).toContain('SauceCard #31337');

    const shippingInfo = await checkoutOverviewPage.getShippingInfo();
    expect(shippingInfo).toContain('Free Pony Express Delivery!');

    // Step 4: Complete order
    await checkoutOverviewPage.clickFinish();
    await checkoutCompletePage.waitForCheckoutCompleteToLoad();

    // Step 5: Verify order completion
    expect(await checkoutCompletePage.isOrderCompleteMessageVisible()).toBeTruthy();
  });

  test('[SAUCEDEMO][TC_015] Missing first name validation', async ({ cartPage, checkoutPage }) => {
    // Step 1: Click checkout
    await cartPage.clickCheckout();
    await checkoutPage.waitForCheckoutStepOneToLoad();

    // Step 2: Leave first name empty
    await checkoutPage.enterLastName('Doe');
    await checkoutPage.enterPostalCode('12345');

    // Step 3: Click continue
    await checkoutPage.clickContinue();

    // Step 4: Verify error message
    expect(await checkoutPage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await checkoutPage.getErrorMessage();
    expect(errorMsg).toContain('First Name is required');
  });

  test('[SAUCEDEMO][TC_016] Missing last name validation', async ({ cartPage, checkoutPage }) => {
    // Step 1: Click checkout
    await cartPage.clickCheckout();
    await checkoutPage.waitForCheckoutStepOneToLoad();

    // Step 2: Leave last name empty
    await checkoutPage.enterFirstName('John');
    await checkoutPage.enterPostalCode('12345');

    // Step 3: Click continue
    await checkoutPage.clickContinue();

    // Step 4: Verify error message
    expect(await checkoutPage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await checkoutPage.getErrorMessage();
    expect(errorMsg).toContain('Last Name is required');
  });

  test('[SAUCEDEMO][TC_017] Missing postal code validation', async ({ cartPage, checkoutPage }) => {
    // Step 1: Click checkout
    await cartPage.clickCheckout();
    await checkoutPage.waitForCheckoutStepOneToLoad();

    // Step 2: Leave postal code empty
    await checkoutPage.enterFirstName('John');
    await checkoutPage.enterLastName('Doe');

    // Step 3: Click continue
    await checkoutPage.clickContinue();

    // Step 4: Verify error message
    expect(await checkoutPage.isErrorMessageVisible()).toBeTruthy();
    const errorMsg = await checkoutPage.getErrorMessage();
    expect(errorMsg).toContain('Postal Code is required');
  });

  test('[SAUCEDEMO][TC_018] Cancel checkout returns to cart', async ({ cartPage, checkoutPage }) => {
    // Step 1: Click checkout
    await cartPage.clickCheckout();
    await checkoutPage.waitForCheckoutStepOneToLoad();

    // Step 2: Click cancel
    await checkoutPage.clickCancel();

    // Step 3: Verify back on cart page
    await cartPage.waitForCartPageToLoad();
  });

  test('[SAUCEDEMO][TC_019] Verify price calculation', async ({ cartPage, checkoutPage, checkoutOverviewPage }) => {
    // Step 1: Complete checkout to overview
    await cartPage.clickCheckout();
    await checkoutPage.waitForCheckoutStepOneToLoad();
    await checkoutPage.proceedToCheckoutOverview('John', 'Doe', '12345');
    await checkoutOverviewPage.waitForCheckoutStepTwoToLoad();

    // Step 2: Verify pricing calculation
    // Backpack = $29.99, Tax ≈ $2.40, Total ≈ $32.39
    await checkoutOverviewPage.verifyPriceCalculation(29.99, 2.40, 32.39);
  });
});