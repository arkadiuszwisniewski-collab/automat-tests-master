import { Locator, Page } from "@playwright/test";

export class GoCambodiaOnlineHomePage {
    readonly page: Page;
    readonly applyForEvisaButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.applyForEvisaButton = page.locator('#booketa');
    }
}