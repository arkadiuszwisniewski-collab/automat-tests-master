import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class PassportaHomePage{
    readonly getVisaButton: Locator;
    readonly getVisasList: Locator;

    constructor(page: Page){
        this.getVisaButton = page.locator("#destinations-navigation-btn");
        this.getVisasList = page.locator('xpath=//ul[@id="destinations-navigation-list"]')
    }

    async chooseDestination(destinationSlug:string) {
        const destinationFromList = this.getVisasList.locator(`xpath=.//a[contains(@href, "${destinationSlug}")]`);
        await destinationFromList.first().click();
    } 

}