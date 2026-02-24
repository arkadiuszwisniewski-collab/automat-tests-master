import {Locator, Page } from "@playwright/test";

export class EVisaVietnamHomePage {
    readonly page: Page;
    readonly applyButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.applyButton = page.locator("(//a[@id='booketa'])[1]");

    };
}