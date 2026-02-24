import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class VisaToIndiaHomePage {
    readonly page: Page;
    readonly applyButton: Locator;
    readonly nameAndSurname: Locator; 
    readonly email: Locator;
    readonly message: Locator;
    readonly sendButton: Locator;


    constructor (page: Page){
        this.page = page;
        this.applyButton = page.locator('.btn-cta');
        this.nameAndSurname = page.locator('[name="contact-name"]');
        this.email = page.locator('[name="contact-email"]');
        this.message = page.locator('[name="contact-message"]');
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