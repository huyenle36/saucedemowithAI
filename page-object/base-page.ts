import { Page } from '@playwright/test';
import { BrowserManagement } from '../core/browser/browser-management';

export class BasePage {
  protected page: Page;

  constructor() {
    this.page = BrowserManagement.getCurrentPage();
  }
}