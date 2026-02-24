import { Locator, Page } from "@playwright/test";

export class EtaAustraliaHomePage {
    readonly page: Page;
    readonly applyForEtaVisa: Locator;

    constructor(page: Page){
        this.page = page;
        this.applyForEtaVisa = page.locator('#booketa')
    }
}