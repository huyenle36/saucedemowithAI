import { test, expect } from '../../fixtures/demo-page-fixture';

test.describe('[SAUCEDEMO] Shopping Cart', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    // Pre-condition: Login with standard user
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.waitForInventoryPageToLoad();
  });

  test('[SAUCEDEMO][TC_009] Add single item to cart', async ({ inventoryPage, cartPage }) => {
    // Step 1: Verify cart is initially empty
    expect(await inventoryPage.isCartBadgeVisible()).toBeFalsy();

    // Step 2: Add item to cart
    await inventoryPage.addBackpackToCart();

    // Step 3: Verify cart count updates
    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(1);
  });

  test('[SAUCEDEMO][TC_010] Add multiple items to cart', async ({ inventoryPage }) => {
    // Step 1: Add multiple items
    await inventoryPage.addBackpackToCart();
    await inventoryPage.addBikeLightToCart();
    await inventoryPage.addBoltTShirtToCart();

    // Step 2: Verify cart shows 3 items
    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(3);
  });

  test('[SAUCEDEMO][TC_011] View cart items', async ({ inventoryPage, cartPage }) => {
    // Step 1: Add item to cart
    await inventoryPage.addBackpackToCart();

    // Step 2: Open cart
    await inventoryPage.openCart();
    await cartPage.waitForCartPageToLoad();

    // Step 3: Verify cart items are displayed
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);

    const itemNames = await cartPage.getCartItemNames();
    expect(itemNames).toContain('Sauce Labs Backpack');
  });

  test('[SAUCEDEMO][TC_012] Remove item from cart', async ({ inventoryPage, cartPage }) => {
    // Step 1: Add item and open cart
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await cartPage.waitForCartPageToLoad();

    // Step 2: Verify item is in cart
    let itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);

    // Step 3: Remove item
    await cartPage.removeItemFromCart(0);

    // Step 4: Verify cart is empty
    expect(await cartPage.isCartEmpty()).toBeTruthy();
  });

  test('[SAUCEDEMO][TC_013] Continue shopping from cart', async ({ inventoryPage, cartPage }) => {
    // Step 1: Add item and open cart
    await inventoryPage.addBackpackToCart();
    await inventoryPage.openCart();
    await cartPage.waitForCartPageToLoad();

    // Step 2: Click continue shopping
    await cartPage.clickContinueShopping();

    // Step 3: Verify back on inventory page
    await inventoryPage.waitForInventoryPageToLoad();

    // Step 4: Verify cart count is maintained
    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(1);
  });
});