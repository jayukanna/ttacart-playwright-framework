import { type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly addToCartTtaFleece: Locator;
  readonly shoppingCartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartTtaFleece = page.locator('[data-test=add-to-cart-tta-fleece-jacket]');
    this.shoppingCartBadge = page.locator('[data-test=shopping-cart-badge]');
  }

  async addFleeceJacketToCart() {
    await this.addToCartTtaFleece.click();
  }
}
