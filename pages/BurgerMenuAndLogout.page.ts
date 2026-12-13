import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class BurgerMenuAndLogout extends BasePage {
    readonly buttonBurgerMenu: Locator;
    readonly buttonLogout: Locator;

    constructor(page: Page) {
        super(page);
        this.buttonBurgerMenu = page.locator('[data-test=open-menu]');
        this.buttonLogout = page.locator('[data-test=logout-sidebar-link]');
    }

    async ClickOnLogoutButton() {
        await this.buttonBurgerMenu.click();
        await this.buttonLogout.click();
    }

}