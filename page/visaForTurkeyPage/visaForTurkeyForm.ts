import { Locator, Page, FrameLocator, expect } from "@playwright/test";
import * as allure from "allure-js-commons";

export class VisaForTurkeyForm{
    readonly page: Page;
    readonly iframe: FrameLocator;

    constructor(page: Page){
        this.page = page;
        this.iframe = this.page.frameLocator('iframe[id^="widget-"]');
    }

    get nationality(){
        return this.iframe.locator('#nationality');
    }

    get moveToFirstStepButton(){
        return this.iframe.locator('#button-next');
    }

    get purposeOfTravel(){
        return this.iframe.locator('#tourism-180s');
    }

    get nextStepAfterPurposeOfTravelButton(){
        return this.iframe.locator('#button-next');
    }

    get plannedDayOfTravel(){
        return this.iframe.locator('#flight-date-day');
    }

    get plannedMonthOfTravel(){
        return this.iframe.locator('#flight-date-month');
    }

    get plannedYearOfTravel(){
        return this.iframe.locator('#flight-date-year');
    }

    get email(){
        return this.iframe.locator('#email');
    }

    get emailConfirm(){
        return this.iframe.locator('#emailConfirm');
    }    

    get contactNumber(){
        return this.iframe.locator('input[id="phone"], input[id="prefix"]');
    }

    get name(){
        return this.iframe.locator('#name');
    }

    get surname(){
        return this.iframe.locator('#surname');
    }

    get bDay(){
        return this.iframe.locator('#birth-date-day')
    }

    get bMonth(){
        return this.iframe.locator('#birth-date-month');
    }

    get bYear(){
        return this.iframe.locator('#birth-date-year');
    }

    get gender(){
        return this.iframe.locator('#gender');
    }

    get passportDataLater(){
        return this.iframe.locator('#passportLater');
    }

    get acceptAllTerms(){
        return this.iframe.locator('#acceptAll');
    }

    get actionNeedeInformation(){
        return this.iframe.locator('.flex.flex-col.gap-2 >> text=Action needed');
    }

    async nationalityAndPurposeOfTravelDetails(nationality){
        await allure.step("Wybieram nationality: ", async () => {
            await this.nationality.click();
            await this.iframe.getByRole('option', { name: nationality }).click();
        });
        await allure.step("Klikam przycisk next", async () => {
            await expect(this.moveToFirstStepButton).toBeEnabled();
            await this.moveToFirstStepButton.click();
        });
        await allure.step("Wybieram typ podróży", async () => {
            await this.purposeOfTravel.click();
        });
    }

    async ContactInformations(email: string, telephone: string){
        await allure.step("Wpełniam datę podróży", async () => {
            await this.plannedDayOfTravel.click();
            await this.iframe.getByRole('option').nth(29).click();
            await this.plannedMonthOfTravel.click();
            await this.iframe.getByRole('option').nth(9).click();
            await this.plannedYearOfTravel.click();
            await this.iframe.getByRole('option').nth(1).click();
        });
        await allure.step("Wpełniam dane kontaktowe", async () => {
            await this.email.fill(email);
            await this.emailConfirm.fill(email);
            await this.contactNumber.fill(telephone);
        });
    }

    async ApplicantDetails(name: string, surname:string){
        await allure.step("Wypełniam dane osobowe", async () => {
            await this.name.fill(name);
            await this.surname.fill(surname);
            await this.bDay.click();
            await this.iframe.getByRole('option').nth(20).click();
            await this.bMonth.click();
            await this.iframe.getByRole('option').nth(6).click();
            await this.bYear.click();
            await this.iframe.getByRole('option').nth(15).click();
            await this.gender.click();
            await this.iframe.getByRole('option').nth(0).click();
        });
    }

    async AddPassportDataLater(){
        await allure.step("Wybieram, że dane paszportu wpiszę później", async () => {
            await this.passportDataLater.click();
        });
    }

    async TravelDetails(purposeofTrav: string, planedDate: string){
        await allure.step("Wypełniam dane podrozy", async () => {
            const iframe = this.page.frameLocator('iframe[id^="widget-"]');
        });
    }

    async AddProductAndTerms(){
        await allure.step("Odrzucam produkty dodatkowe oraz akceptuje termsy", async () => {
        await this.acceptAllTerms.click();});
    }

    async NextButton(isPayment: boolean){
        await allure.step("Klikam przycisk next", async () => {
            if(isPayment){
                await expect(this.nextStepAfterPurposeOfTravelButton.first()).toBeDisabled();
            }
            await expect(this.nextStepAfterPurposeOfTravelButton.first()).toBeEnabled();
            await this.nextStepAfterPurposeOfTravelButton.first().click();
            await this.page.waitForLoadState('domcontentloaded');
        });
    }

    async expectActionNeedeFrameVisible(){
        await expect(this.actionNeedeInformation).toBeVisible();
    }
}