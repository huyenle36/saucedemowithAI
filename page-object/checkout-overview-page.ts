import { BasePage } from './base-page';
import { expect } from '@playwright/test';

export class CheckoutOverviewPage extends BasePage {
  private paymentInfoLabel = this.page.locator('[data-test="payment-info-label"]');
  private shippingInfoLabel = this.page.locator('[data-test="shipping-info-label"]');
  private subtotalLabel = this.page.locator('[data-test="subtotal-label"]');
  private taxLabel = this.page.locator('[data-test="tax-label"]');
  private totalLabel = this.page.locator('[data-test="total-label"]');
  private finishButton = this.page.locator('[data-test="finish"]');
  private cancelButton = this.page.locator('[data-test="cancel"]');
  private cartItemNames = this.page.locator('[data-test="inventory-item-name"]');

  async waitForCheckoutStepTwoToLoad() {
    await expect(this.page).toHaveURL(/.*checkout-step-two.html/);
    await expect(this.finishButton).toBeVisible();
  }

  async getPaymentInfo() {
    const card = this.page.locator('text=SauceCard').first();
    if (await card.count() > 0) return await card.textContent();
    return await this.paymentInfoLabel.textContent();
  }

  async getShippingInfo() {
    const ship = this.page.locator('text=Pony Express').first();
    if (await ship.count() > 0) return await ship.textContent();
    return await this.shippingInfoLabel.textContent();
  }

  async getSubtotal() {
    const text = await this.subtotalLabel.textContent();
    return parseFloat(text?.replace('Item total: $', '') || '0');
  }

  async getTax() {
    const text = await this.taxLabel.textContent();
    return parseFloat(text?.replace('Tax: $', '') || '0');
  }

  async getTotal() {
    const text = await this.totalLabel.textContent();
    return parseFloat(text?.replace('Total: $', '') || '0');
  }

  async getCartItemNames() {
    return await this.cartItemNames.allTextContents();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async verifyPriceCalculation(expectedItem: number, expectedTax: number, expectedTotal: number) {
    const subtotal = await this.getSubtotal();
    const tax = await this.getTax();
    const total = await this.getTotal();

    expect(subtotal).toBeCloseTo(expectedItem, 2);
    expect(tax).toBeCloseTo(expectedTax, 2);
    expect(total).toBeCloseTo(expectedTotal, 2);
  }
}