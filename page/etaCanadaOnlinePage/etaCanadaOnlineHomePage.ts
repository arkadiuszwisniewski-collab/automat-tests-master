import { Locator, Page } from "@playwright/test";

export class EtacanadaonlineHomePage{
    readonly page: Page;
    readonly applyButton: Locator;
    

    constructor(page:Page){
        this.page = page;
        this.applyButton = page.locator('#booketa-header');
    }

}