import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class TanzanianVisaHomePage {
    readonly page: Page;
    readonly applyButton: Locator;
    readonly nameAndSurname: Locator;
    readonly email: Locator;
    readonly message: Locator;
    readonly sendButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.applyButton = page.locator("//a[contains(@class, 'btn btn-primary btn-lg tzn-btn-apply btn-next')]");
        this.nameAndSurname = page.locator('[placeholder="Name"]');
        this.email = page.locator('[placeholder="E-mail"]');
        this.message = page.locator('[placeholder="Your message"]');
        this.sendButton = page.locator('#btnContactSubmit');
    }
     
    async contactMessage (name: string, eMail: string, messageText: string){
    await allure.step("Wpisuję imię i nazwisko", async () => {
        await this.nameAndSurname.fill(name);})
    await allure.step("Wpisuję email", async () => {
        await this.email.fill(eMail);})
    await allure.step("Wpisuję wiadomość", async () => {
        await this.message.fill(messageText);})
    await allure.step("Klikam send", async () => {
        await this.sendButton.click();})
    }
}