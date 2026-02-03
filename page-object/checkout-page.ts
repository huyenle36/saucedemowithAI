import { BasePage } from './base-page';
import { expect } from '@playwright/test';

export class CheckoutPage extends BasePage {
  private firstNameInput = this.page.locator('[data-test="firstName"]');
  private lastNameInput = this.page.locator('[data-test="lastName"]');
  private postalCodeInput = this.page.locator('[data-test="postalCode"]');
  private continueButton = this.page.locator('[data-test="continue"]');
  private cancelButton = this.page.locator('[data-test="cancel"]');
  private errorMessage = this.page.locator('[data-test="error"]');

  async waitForCheckoutStepOneToLoad() {
    await expect(this.page).toHaveURL(/.*checkout-step-one.html/);
    await expect(this.firstNameInput).toBeVisible();
  }

  async enterFirstName(firstName: string) {
    await this.firstNameInput.fill(firstName);
  }

  async enterLastName(lastName: string) {
    await this.lastNameInput.fill(lastName);
  }

  async enterPostalCode(postalCode: string) {
    await this.postalCodeInput.fill(postalCode);
  }

  async fillCheckoutForm(firstName: string, lastName: string, postalCode: string) {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterPostalCode(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }

  async proceedToCheckoutOverview(firstName: string, lastName: string, postalCode: string) {
    await this.fillCheckoutForm(firstName, lastName, postalCode);
    await this.clickContinue();
  }
}