import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class PassportaDestinationPage{
    readonly page: Page;
    readonly applyButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.applyButton = page.locator(".main-destination-cta");
    }

    async clickOnApplyFormButton(){
        try {
            await this.applyButton.first().click();
        } catch (error) {
            console.log(`Failed to click apply button: ${error}`);
            throw error;
        }
    }
}