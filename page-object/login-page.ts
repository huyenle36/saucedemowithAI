import { BasePage } from './base-page';
import { expect } from '@playwright/test';

export class LoginPage extends BasePage {
  private usernameInput = this.page.locator('[data-test="username"]');
  private passwordInput = this.page.locator('[data-test="password"]');
  private loginButton = this.page.locator('[data-test="login-button"]');
  private errorMessage = this.page.locator('[data-test="error"]');

  async navigateToLoginPage() {
    await this.page.goto('https://www.saucedemo.com/');
    await expect(this.usernameInput).toBeVisible();
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.navigateToLoginPage();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }

  async isUsernameFieldVisible() {
    return await this.usernameInput.isVisible();
  }

  async isPasswordFieldVisible() {
    return await this.passwordInput.isVisible();
  }

  async isLoginButtonVisible() {
    return await this.loginButton.isVisible();
  }
}