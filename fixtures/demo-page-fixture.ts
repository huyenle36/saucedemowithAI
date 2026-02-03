import { test as base } from '@playwright/test';
import { LoginPage } from '../page-object/login-page';
import { InventoryPage } from '../page-object/inventory-page';
import { CartPage } from '../page-object/cart-page';
import { CheckoutPage } from '../page-object/checkout-page';
import { CheckoutOverviewPage } from '../page-object/checkout-overview-page';
import { CheckoutCompletePage } from '../page-object/checkout-complete-page';
import { BrowserManagement } from '../core/browser/browser-management';

type DemoFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
};

export const test = base.extend<DemoFixtures>({
  loginPage: async ({ page }, use) => {
    BrowserManagement.setCurrentPage(page);
    const loginPage = new LoginPage();
    await use(loginPage);
    BrowserManagement.clearCurrentPage();
  },

  inventoryPage: async ({ page }, use) => {
    BrowserManagement.setCurrentPage(page);
    const inventoryPage = new InventoryPage();
    await use(inventoryPage);
    BrowserManagement.clearCurrentPage();
  },

  cartPage: async ({ page }, use) => {
    BrowserManagement.setCurrentPage(page);
    const cartPage = new CartPage();
    await use(cartPage);
    BrowserManagement.clearCurrentPage();
  },

  checkoutPage: async ({ page }, use) => {
    BrowserManagement.setCurrentPage(page);
    const checkoutPage = new CheckoutPage();
    await use(checkoutPage);
    BrowserManagement.clearCurrentPage();
  },

  checkoutOverviewPage: async ({ page }, use) => {
    BrowserManagement.setCurrentPage(page);
    const checkoutOverviewPage = new CheckoutOverviewPage();
    await use(checkoutOverviewPage);
    BrowserManagement.clearCurrentPage();
  },

  checkoutCompletePage: async ({ page }, use) => {
    BrowserManagement.setCurrentPage(page);
    const checkoutCompletePage = new CheckoutCompletePage();
    await use(checkoutCompletePage);
    BrowserManagement.clearCurrentPage();
  },
});

export { expect } from '@playwright/test';