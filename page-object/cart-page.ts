import { BasePage } from './base-page';
import { expect } from '@playwright/test';

export class CartPage extends BasePage {
  private cartItems = this.page.locator('.cart_item');
  private checkoutButton = this.page.locator('[data-test="checkout"]');
  private continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');
  private removeButtons = this.page.locator('.cart_item button:has-text("Remove")');

  async waitForCartPageToLoad() {
    await expect(this.page).toHaveURL(/.*cart.html/);
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getCartItemNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async getCartItemPrices() {
    const priceTexts = await this.page.locator('.inventory_item_price').allTextContents();
    return priceTexts.map(price => parseFloat(price.replace('$', '')));
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  async clickContinueShopping() {
    await this.continueShoppingButton.click();
  }

  async removeItemFromCart(itemIndex: number = 0) {
    const removeButton = this.removeButtons.nth(itemIndex);
    await removeButton.click();
  }

  async isCheckoutButtonVisible() {
    return await this.checkoutButton.isVisible();
  }

  async isContinueShoppingButtonVisible() {
    return await this.continueShoppingButton.isVisible();
  }

  async isCartEmpty() {
    return (await this.cartItems.count()) === 0;
  }
}