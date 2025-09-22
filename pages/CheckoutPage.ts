import { Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async fillDetails(firstName: string, lastName: string, zip: string) {
    await this.page.fill('#first-name', firstName);
    await this.page.fill('#last-name', lastName);
    await this.page.fill('#postal-code', zip);
    await this.page.click('#continue');
  }
  async finish() { await this.page.click('#finish'); }
  async getConfirmation() { return await this.page.textContent('.complete-header'); }
}