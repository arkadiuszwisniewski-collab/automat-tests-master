import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

export class VisaSaudiHomePage {
    readonly page: Page;
    readonly applyOnline: Locator;
    readonly fullName: Locator;
    readonly emailAddress: Locator;
    readonly message: Locator;
    readonly submit: Locator;

    constructor (page:Page) {
        this.page = page;
        this.applyOnline = page.locator('(//a[@class="front-btn btn-cta"])[1]');
        this.fullName = page.locator('[name="contact-name"]')
        this.emailAddress = page.locator('[name="contact-email"]')
        this.message = page.locator('[name="contact-message"]')
        this.submit = page.locator('#btnContactSubmit')
    }

    async sendMessage(fullName:string, emailAddress:string, message:string)
    {
    await allure.step("Wpisuję imię i nazwisko", async () => { 
        await this.fullName.fill(fullName);})
    await allure.step("Wpisuję adres email", async () => { 
        await this.emailAddress.fill(emailAddress);})
    await allure.step("Wpisuję wiadomość", async () => { 
        await this.message.fill(message);})
    await allure.step("Wysyłam", async () => { 
        await this.submit.click();})  
    }
}