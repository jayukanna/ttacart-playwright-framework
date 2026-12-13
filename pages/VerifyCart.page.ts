import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class VerifyCart extends BasePage {

  readonly inventoryItemName: Locator;
  readonly inventoryItemPrice: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryItemName = page.locator("[data-test='inventory-item-name']");
    this.inventoryItemPrice = page.locator("[data-test='inventory-item-price']");
  }
 
  async ClickOnCheckoutButton(){

    await this.page.locator("[data-test='checkout']").click();
  }

 }
