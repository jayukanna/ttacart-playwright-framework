import {type Locator, type Page } from '@playwright/test';

export class CheckoutComplete {
    readonly page: Page;
    readonly completeHeader: Locator;
    readonly BackHomeButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.completeHeader = page.locator('[data-test=complete-header]');
        this.BackHomeButton = page.locator('[data-test=back-to-products]');
    }

    async clickBackHomeButton() {
        await this.BackHomeButton.click();
    }

}