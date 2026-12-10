import { type Locator, type Page } from '@playwright/test';

export class BurgerMenuAndLogout {
    readonly page: Page;
    readonly buttonBurgerMenu: Locator;
    readonly buttonLogout: Locator;

    constructor(page: Page) {
        this.page = page;
        this.buttonBurgerMenu = page.locator('[data-test=open-menu]');
        this.buttonLogout = page.locator('[data-test=logout-sidebar-link]');
    }

    async ClickOnLogoutButton() {
        await this.buttonBurgerMenu.click();
        await this.buttonLogout.click();
    }

}