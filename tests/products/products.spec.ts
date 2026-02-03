import { test, expect } from '../../fixtures/demo-page-fixture';

test.describe('[SAUCEDEMO] Product Listing & Navigation', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    // Pre-condition: Login with standard user
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.waitForInventoryPageToLoad();
  });

  test('[SAUCEDEMO][TC_005] View products list', async ({ inventoryPage }) => {
    // Step 1: Verify inventory page is loaded
    const productCount = await inventoryPage.getProductCount();
    expect(productCount).toBeGreaterThanOrEqual(6);

    // Step 2: Verify each product has required elements
    const productNames = await inventoryPage.getProductNames();
    expect(productNames.length).toBeGreaterThanOrEqual(6);
    expect(productNames[0]).toBeTruthy();
  });

  test('[SAUCEDEMO][TC_006] Sort products by name (A to Z)', async ({ inventoryPage }) => {
    // Step 1: Verify sort dropdown is visible
    await inventoryPage.sortBy('Name (A to Z)');

    // Step 2: Wait for products to be sorted
    await inventoryPage.page.waitForTimeout(500);

    // Step 3: Verify products are sorted alphabetically
    const productNames = await inventoryPage.getProductNames();
    const sortedNames = [...productNames].sort();
    expect(productNames).toEqual(sortedNames);
  });

  test('[SAUCEDEMO][TC_007] Sort products by price (low to high)', async ({ inventoryPage }) => {
    // Step 1: Select price sort option
    await inventoryPage.sortBy('Price (low to high)');

    // Step 2: Wait for sorting
    await inventoryPage.page.waitForTimeout(500);

    // Step 3: Verify prices are sorted
    const prices = await inventoryPage.getProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  });

  test('[SAUCEDEMO][TC_008] View product details', async ({ inventoryPage }) => {
    // Step 1: Click on a product
    const productNames = await inventoryPage.getProductNames();
    expect(productNames.length).toBeGreaterThan(0);

    await inventoryPage.clickOnProduct(productNames[0]);

    // Step 2: Verify product detail page
    expect(inventoryPage.page.url()).toContain('inventory-item');
  });
});