import { Locator, Page } from "@playwright/test";

export class OmanEvisaHomePage {
    readonly page: Page;
    readonly applyOnline: Locator;

    constructor (page:Page) {
        this.page = page;
        this.applyOnline = page.locator('(//a[@class="front-btn btn-cta"])[1]');
    }
}