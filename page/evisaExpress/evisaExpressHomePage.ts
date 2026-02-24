import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class EvisaExpressHomePage{
    readonly page: Page;
    readonly getVisaButton: Locator;
    readonly getVisasList: Locator;

    constructor(page: Page){
        this.page = page;
        this.getVisaButton = page.locator("#menu-desktop-get-visa");
        this.getVisasList = page.locator('xpath=//div[@class="container destinations-list-wrapper"]')
    }

    async chooseDestination(destinationSlug:string) {
        const destinationFromList = this.getVisasList.locator(`xpath=.//a[contains(@href, "${destinationSlug}")]`);
        await destinationFromList.first().click();
    } 

}