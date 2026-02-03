import { BasePage } from './base-page';
import { expect } from '@playwright/test';

export class InventoryPage extends BasePage {
  private productSort = this.page.locator('[data-test="product-sort-container"]');
  private productItems = this.page.locator('[data-test="inventory-item"]');
  private productNames = this.page.locator('[data-test="inventory-item-name"]');
  private productPrices = this.page.locator('[data-test="inventory-item-price"]');
  private cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
  private cartLink = this.page.locator('[data-test="shopping-cart-link"]');
  private menuButton = this.page.locator('[data-test="bm-burger-button"]');

  async waitForInventoryPageToLoad() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.productItems.first()).toBeVisible();
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  async getProductPrices() {
    const priceTexts = await this.productPrices.allTextContents();
    return priceTexts.map(price => parseFloat(price.replace('$', '')));
  }

  async sortBy(sortOption: string) {
    await this.productSort.selectOption(sortOption);
  }

  async addProductToCart(productDataTest: string) {
    const addButton = this.page.locator(`[data-test="${productDataTest}"]`);
    await addButton.click();
  }

  async clickOnProduct(productName: string) {
    await this.page.locator(`[data-test="inventory-item-name"]:has-text("${productName}")`).click();
  }

  async getCartCount() {
    const badgeText = await this.cartBadge.textContent();
    return badgeText ? parseInt(badgeText) : 0;
  }

  async openCart() {
    await this.cartLink.click();
  }

  async isCartBadgeVisible() {
    return await this.cartBadge.isVisible();
  }

  async getProductByName(productName: string) {
    return this.page.locator(`text=${productName}`).first();
  }

  async addBackpackToCart() {
    await this.addProductToCart('add-to-cart-sauce-labs-backpack');
  }

  async addBikeLightToCart() {
    await this.addProductToCart('add-to-cart-sauce-labs-bike-light');
  }

  async addBoltTShirtToCart() {
    await this.addProductToCart('add-to-cart-sauce-labs-bolt-t-shirt');
  }
}