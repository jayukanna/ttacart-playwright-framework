import {type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutComplete extends BasePage{
    readonly completeHeader: Locator;
    readonly BackHomeButton: Locator;

    constructor(page: Page) {
    super(page);
        this.completeHeader = page.locator('[data-test=complete-header]');
        this.BackHomeButton = page.locator('[data-test=back-to-products]');
    }

    async clickBackHomeButton() {
        await this.BackHomeButton.click();
    }

}