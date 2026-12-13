import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutUpdateInformation extends BasePage {  
  readonly textboxFirstName: Locator;
  readonly textboxLastName: Locator;
  readonly textboxZipPostalCode: Locator;
  readonly buttonContinue: Locator;

  constructor(page: Page) {
    super(page);
    this.textboxFirstName = page.getByRole("textbox", { name: "First Name" });
    this.textboxLastName = page.getByRole("textbox", { name: "Last Name" });
    this.textboxZipPostalCode = page.getByRole("textbox", { name: "Zip/Postal Code" });
    this.buttonContinue = page.getByRole("button", { name: "Continue" });
  }

    async enterCheckoutInformation(firstName: string, lastName: string, zipPostalCode: string) {
    await this.textboxFirstName.fill(firstName);
    await this.textboxLastName.fill(lastName);
    await this.textboxZipPostalCode.fill(zipPostalCode);
    await this.buttonContinue.click();
  }       
}
