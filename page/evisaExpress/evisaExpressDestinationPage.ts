import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class EvisaExpressDestinationPage{
    readonly page: Page;
    readonly applyButton: Locator;
    readonly cookieAccept: Locator;

    constructor(page: Page){
        this.page = page;
        this.applyButton = page.locator(".main-destination-cta");
        this.cookieAccept = page.locator('button[title="Accept all cookies"]');
    }

    async clickOnApplyFormButton(){
        this.applyButton.first().click();
    }

    async acceptCookies(){
        await this.cookieAccept.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
        const isVisible = await this.cookieAccept.isVisible();
        if(isVisible){
            await this.cookieAccept.click();
        }
    }
}