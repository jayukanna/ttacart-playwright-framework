import { type Locator, type Page } from '@playwright/test';

export class Cartdetails {
  readonly page: Page;
  readonly inventoryItemDesc: Locator;
  readonly inventoryItemPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItemDesc = page.getByTestId("inventory-item-desc");
    this.inventoryItemPrice = page.getByTestId("inventory-item-price");
  }
 

 }
