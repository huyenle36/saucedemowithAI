import { Page } from '@playwright/test';

export class BrowserManagement {
  private static currentPage: Page;

  static setCurrentPage(page: Page) {
    this.currentPage = page;
  }

  static getCurrentPage(): Page {
    if (!this.currentPage) {
      throw new Error('Page is not initialized. Call setCurrentPage first.');
    }
    return this.currentPage;
  }

  static clearCurrentPage() {
    this.currentPage = undefined as any;
  }
}