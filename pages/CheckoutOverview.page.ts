import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutOverview extends BasePage {  
  readonly inventoryItemName: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly buttonFinish: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItemName = page.locator('[data-test=inventory-item-name]');
    this.subtotalLabel =  page.locator('[data-test=subtotal-label]'); 
    this.taxLabel = page.locator('[data-test=tax-label]');
    this.totalLabel = page.locator('[data-test=total-label]');
    this.buttonFinish = page.getByRole("button", { name: "Finish" });
  }

    async clickFinishButton() {
    await this.buttonFinish.click();
  }
}
