import { Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async addToCart(item: string) {
    const slug = item.toLowerCase().replace(/\s+/g, '-');
    await this.page.click(`[data-test="add-to-cart-${slug}"]`);
  }
  async goToCart() { await this.page.click('.shopping_cart_link'); }
}