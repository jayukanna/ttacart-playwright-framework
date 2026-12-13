import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly addToCartTtaFleece: Locator;
  readonly shoppingCartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.addToCartTtaFleece = page.locator('[data-test=add-to-cart-tta-fleece-jacket]');
    this.shoppingCartBadge = page.locator('[data-test=shopping-cart-badge]');
  }

  async addFleeceJacketToCart() {
    await this.addToCartTtaFleece.click();
  }
}
