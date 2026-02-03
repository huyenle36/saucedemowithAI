import { BasePage } from './base-page';
import { expect } from '@playwright/test';

export class CheckoutCompletePage extends BasePage {
  private completeHeader = this.page.locator('[data-test="complete-header"]');
  private completeText = this.page.locator('[data-test="complete-text"]');
  private backHomeButton = this.page.locator('[data-test="back-to-products"]');

  async waitForCheckoutCompleteToLoad() {
    await expect(this.page).toHaveURL(/.*checkout-complete.html/);
    await expect(this.completeHeader).toBeVisible();
  }

  async getCompleteHeader() {
    return await this.completeHeader.textContent();
  }

  async getCompleteText() {
    return await this.completeText.textContent();
  }

  async clickBackHome() {
    await this.backHomeButton.click();
  }

  async isOrderCompleteMessageVisible() {
    return await this.completeHeader.isVisible();
  }
}