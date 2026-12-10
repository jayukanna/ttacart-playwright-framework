import { type Locator, type Page } from '@playwright/test';

export class VerifyCart {
  readonly page: Page;
  readonly inventoryItemName: Locator;
  readonly inventoryItemPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItemName = page.locator("[data-test='inventory-item-name']");
    this.inventoryItemPrice = page.locator("[data-test='inventory-item-price']");
  }
 
  async ClickOnCheckoutButton(){

    await this.page.locator("[data-test='checkout']").click();
  }

 }
