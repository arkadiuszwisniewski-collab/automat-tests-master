import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class EvisaKenyaHomePage {
    readonly page: Page;
    readonly applyButton: Locator;
    readonly fullName: Locator;
    readonly emailAddress: Locator;
    readonly message: Locator;
    readonly submit: Locator;
    readonly alertMailed:Locator

    constructor(page: Page) {
        this.page = page;
        this.applyButton = page.locator("(//a[@class='btn btn-default btn-effect top-btn'])[1]");
        this.fullName = page.locator('[name="contact-name"]')
        this.emailAddress = page.locator('[name="contact-email"]')
        this.message = page.locator('[name="contact-message"]')
        this.submit = page.locator('#btnContactSubmit')
        this.alertMailed = page.locator('#formContactAlert')
    }

    async sendMessage(fullName:string, emailAddress:string, message:string)
    {
    await allure.step("Wpisuję imię i nazwisko", async () => { 
        await this.fullName.fill(fullName);})
    await allure.step("Wpisuję adres email", async () => { 
        await this.emailAddress.fill(emailAddress);})
    await allure.step("Wpisuję wiadomość", async () => { 
        await this.message.fill(message);})
    await allure.step("Wysyłam formularz kontaktowy", async () => { 
        await this.submit.click();})  
    }
}