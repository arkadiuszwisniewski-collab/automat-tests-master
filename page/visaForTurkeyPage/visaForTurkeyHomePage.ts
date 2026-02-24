import { Locator, Page, expect } from "@playwright/test";
import * as allure from "allure-js-commons";

export class VisaForTurkeyHomePage{
    readonly page: Page;
    readonly applyOnline: Locator;
    readonly nameContact: Locator;
    readonly emailContact: Locator;
    readonly messageContact: Locator;
    readonly sendContact: Locator;

    constructor(page: Page){
        this.page = page;
        this.applyOnline = page.locator('#booketa');
        this.nameContact = page.locator('input[name="contact-name"]');
        this.emailContact = page.locator('input[name="contact-email"]');
        this.messageContact = page.locator('textarea[name="contact-message"]');
        this.sendContact = page.locator('#btnContactSubmit');
    }

    async ContactForm(name: string, emial:string, message:string){
        await allure.step("Wpisuje imię", async () => {
            await this.nameContact.fill(name);});
        await allure.step("Wpisuje Email kontatkowy", async () => {
            await this.emailContact.fill(emial);});
        await allure.step("Wpisuje wiadomość", async () => {
            await this.messageContact.fill(message);});
    }


    async NameContact(name: string){
        await allure.step("Wpisuje imię", async () => {
            await this.nameContact.fill(name);});
    }

    async EmailContact(emial: string){
        await allure.step("Wpisuje Email kontaktowy", async () => {
            await this.emailContact.fill(emial);});
    }

    async MessageContact(message: string){
        await allure.step("Wpisuje wiadomość", async () => {
            await this.messageContact.fill(message);});
    }

    async SendButton(){
        await allure.step("Klikam przycisk Wyślij", async () => {
            await this.sendContact.click();});
        await expect(this.sendContact).not.toBeDisabled();
        await allure.step("Czyszczę pole imię", async () => {
            await this.nameContact.clear();});
        await allure.step("Czyszczę pole email", async () => {
            await this.emailContact.clear();});
        await allure.step("Czyszczę pole wiadomość", async () => {
            await this.messageContact.clear();});
    }

    async PostChecker(name: string, email: string, message: string){
        await allure.step("Sprawdzam wysyłane zapytanie i porównuje wpisane przezemnie dane", async () => {
        const [request] = await Promise.all([
            this.page.waitForRequest(request => 
              request.url().includes('/contact') && request .method() === 'POST'),
            await this.sendContact.click()]);
            await expect(this.sendContact).toBeDisabled();
            const rawdata = request.postData();
            await expect(rawdata).toContain(encodeURIComponent(name));
            await expect(rawdata).toContain(encodeURIComponent(email));
            await expect(rawdata).toContain(encodeURIComponent(message));
    })};
}