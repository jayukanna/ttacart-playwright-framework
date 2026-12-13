
import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class Loginpage extends BasePage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  constructor(page: Page) {
 super(page);
    this.username = page.getByRole("textbox", { name: "Username" });
    this.password = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.loginErrorMessage = page.locator("[data-test='error']");
  }

  async goto() {
    await this.page.goto('');
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  };
}