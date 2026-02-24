import {Locator, Page } from "@playwright/test";

export class VignetteHomePage {
    readonly page: Page;
    readonly applyButton: Locator;
    readonly applyButtonCzech: Locator;
    readonly applyButtonRomania: Locator;
    readonly cookieButtonAccept: Locator;

    constructor(page: Page) {
        this.page = page;
        this.applyButton = page.locator("(//a[@class='orderVignetteButton filled fullWidth'])");
        this.applyButtonCzech = page.locator("(//a[@class='orderVignetteButton filled fullWidth czechia'])");
        this.applyButtonRomania = page.locator("(//a[@class='orderVignetteButton filled fullWidth romania'])");
        this.cookieButtonAccept = page.getByRole('button', { name: 'Accept all' });

    };
}