import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import {Day, Month, Year} from "../../data/calendar";

export class GoCambodiaOnlineFormPage {
    readonly page: Page;
    readonly formClass: Locator;
    readonly nameInput: Locator;
    readonly surnameInput: Locator;
    readonly emailInput: Locator;
    readonly emailRepeatInput: Locator;
    readonly dayOfBirthSelect: Locator;
    readonly monthOfBirthSelect: Locator;
    readonly yearOfBirthSelect: Locator;
    readonly countryOfBirthSelect: Locator;
    readonly gender: Locator;
    readonly acceptAllTermsCheckbox: Locator;
    readonly nextStepButton: Locator;
    readonly nationalitySelect: Locator;
    readonly typeOfVisaSelect: Locator;
    readonly pruposeOfStay: Locator;
    readonly dateOfTravel: Locator;
    readonly intendedArrivalDate: Locator;
    readonly portOfEntry: Locator;
    readonly passportNumberInput: Locator;
    readonly passportCountry: Locator;
    readonly passportDayOfIssue: Locator;
    readonly passportMonthOfIssue: Locator;
    readonly passportYearOfIssue: Locator;
    readonly passportDayOfExpiry: Locator;
    readonly passportMonthOfExpiry: Locator;
    readonly passportYearOfExpiry: Locator;
    readonly streetAddressInput: Locator;
    readonly houseNumberAddressInput: Locator;
    readonly apartmentNumberInput: Locator;
    readonly zipCodeAddressInput: Locator;
    readonly cityAddressInput: Locator;
    readonly countryAddressASelect: Locator;
    readonly applicantPhoneNumber: Locator;
    readonly notWantInsurance: Locator;
    readonly wantInsurance: Locator;
    readonly insuranceStartDate: Locator;
    readonly insuranceEndDate: Locator;
    readonly signalIdunaTermsAccept: Locator;
    readonly insuranceTerms: Locator;
    readonly notWantFastTrack: Locator;
    readonly wantFastTrask: Locator;
    readonly arrivalTimeFT: Locator;
    readonly flightNumberFT: Locator;
    readonly notWantDenialProtection: Locator;
    readonly wantDenialProtection: Locator;
    readonly applyButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.formClass = page.locator('.form');
        this.nameInput = page.locator('#form-field-name');
        this.surnameInput = page.locator('#form-field-surname');
        this.emailInput = page.locator('#form-field-contact-email');
        this.emailRepeatInput = page.locator('#form-field-contact-email-repeat');
        this.dayOfBirthSelect = page.locator('#form-field-birth-day');
        this.monthOfBirthSelect = page.locator('#form-field-birth-month');
        this.yearOfBirthSelect = page.locator('#form-field-birth-year');
        this.countryOfBirthSelect = page.locator('#form-field-birth-country');
        this.gender = page.locator('(//input[@name="form[gender]"])[1]');
        this.acceptAllTermsCheckbox = page.locator('//input[@name="form[terms-accept-all]"]');
        this.nextStepButton = page.locator('//button[@class="submit-btn btn-cta step-btn"]');
        this.nationalitySelect = page.locator('#form-field-nationality');
        this.typeOfVisaSelect = page.locator('#form-field-dov-purpose');
        this.pruposeOfStay = page.locator('#form-field-purpose-of-stay');
        this.dateOfTravel = page.locator('(//input[@name="form[flight-date]"])[1]');
        this.intendedArrivalDate = page.locator("//a[@class='ui-state-default']");
        this.portOfEntry = page.locator('#form-field-port-of-arrival');
        this.passportNumberInput = page.locator('#form-field-passport-number');
        this.passportCountry = page.locator('#form-field-passport-country');
        this.passportDayOfIssue = page.locator('#form-field-passport-date-day');
        this.passportMonthOfIssue = page.locator('#form-field-passport-date-month');
        this.passportYearOfIssue = page.locator('#form-field-passport-date-year');
        this.passportDayOfExpiry = page.locator('#form-field-passport-expire-day');
        this.passportMonthOfExpiry = page.locator('#form-field-passport-expire-month');
        this.passportYearOfExpiry = page.locator('#form-field-passport-expire-year');
        this.streetAddressInput = page.locator('#form-field-applicant-adress-street');
        this.apartmentNumberInput = page.locator('#form-field-applicant-adress-apartment-number');
        this.houseNumberAddressInput = page.locator('#form-field-applicant-adress-house-number');
        this.zipCodeAddressInput = page.locator('#form-field-applicant-adress-zip-code');
        this.cityAddressInput = page.locator('#form-field-applicant-adress-town');
        this.countryAddressASelect = page.locator('#form-field-applicant-adress-country');
        this.applicantPhoneNumber = page.locator('#form-field-contact-phone');
        this.notWantInsurance = page.locator("(//input[@name='form[travel-insurance]'])[2]");
        this.wantInsurance = page.locator("(//input[@name='form[travel-insurance]'])[1]");
        this.insuranceStartDate = page.locator('#form-field-travel-insurance-start-date');
        this.insuranceEndDate = page.locator('#form-field-travel-insurance-end-date');
        this.signalIdunaTermsAccept = page.locator('(//input[@name="form[travel-insurance-answer]"])[1]');
        this.insuranceTerms = page.locator('(//input[@name="form[insurance-terms]"])[1]');
        this.notWantFastTrack = page.locator("(//input[@name='form[fast-track]'])[2]");
        this.wantFastTrask = page.locator("(//input[@name='form[fast-track]'])[1]");
        this.arrivalTimeFT = page.locator('#form-field-flight-time');
        this.flightNumberFT = page.locator('#form-field-flight-number');
        this.notWantDenialProtection = page.locator("(//input[@name='form[denial-protection]'])[2]");
        this.wantDenialProtection = page.locator("(//input[@name='form[denial-protection]'])[1]");
        this.applyButton = page.locator('#submitform');
    }

    async fillInPersonalDetails(name: string, surname: string, email: string, birthDay: number, birthMonth: number, birthYear: number, countryOfBirth: string){
        const bDay = Day(birthDay);
        const bMonth = Month(birthMonth);
        const bYear = Year(birthYear);

        await allure.step("Wpisuję imię", async () => {
            await this.nameInput.fill(name);})
        await allure.step("Wpisuję nazwisko", async () => {
            await this.surnameInput.fill(surname);})
        await allure.step("Wpisuję email", async () => {
            await this.emailInput.fill(email);})
        await allure.step("Wpisuję powtórzenie maila", async () => {
            await this.emailRepeatInput.fill(email);})
        await allure.step("Wybieram dzień urodzenia", async () => {
            await this.dayOfBirthSelect.selectOption(String(bDay));})
        await allure.step("Wybieram miesiąc urodzenia", async () => {
            await this.monthOfBirthSelect.selectOption(String(bMonth));})
        await allure.step("Wybieram rok urodzenia", async () => {
            await this.yearOfBirthSelect.selectOption(String(bYear));})
        await allure.step("Wybieram państwo urodzenia", async () => {
            await this.countryOfBirthSelect.selectOption(countryOfBirth);})
        await allure.step("Wybieram płeć", async () => {
            await this.gender.click({ force: true });})
    }

    async fillInTerms(){
        await allure.step("Akceptuję wszystkie warunki użykowania", async () => {
            await this.acceptAllTermsCheckbox.click({ force: true });})
    }

    async clickNextButton(){
        await allure.step("Klikam przycisk next", async () => {
            await this.nextStepButton.click();})
    }

    async fillInBasicInfo(nationality: string, typeOfVisa: string, purposeOfStay: string, dateOfTravel: number, portOfArrival: string){
        await allure.step("Wybieram narodowość", async () => {
            await this.nationalitySelect.selectOption({value : nationality});})
        await allure.step("Wybieram typ wizy", async () => {
            await this.typeOfVisaSelect.selectOption({value : typeOfVisa});})
        await allure.step("Wybieram po co zostaje w Kambodży", async () => {
            await this.pruposeOfStay.selectOption({value : purposeOfStay});})   
        await allure.step("Wybieram datę wylotu", async () => {
            await this.dateOfTravel.click();
            await this.intendedArrivalDate.nth(dateOfTravel).click();})
        await allure.step("Wybieram port wjazdu", async () => {
            await this.portOfEntry.selectOption({value : portOfArrival});})
    }

    async fillInPassportDetails(passport: string, passportCountry: string, issueDay: number, issueMonth: number, issueYear: number, expiryDay: number, expiryMonth: number, expiryYear: number){
        const issDay = Day(issueDay);
        const issMonth = Month(issueMonth);
        const issYear = Year(issueYear);

        const expDay = Day(expiryDay);
        const expMonth = Month(expiryMonth);
        const expYear = Year(expiryYear);

        await allure.step("Wpisuje numer paszportu", async () => {
            await this.passportNumberInput.fill(passport);})
        await allure.step("Wybieram kraj wydania paszportu", async () => {
            await this.passportCountry.selectOption({value : passportCountry});})
        await allure.step("Wybieram dzień wydania paszportu", async () => {
            await this.passportDayOfIssue.selectOption(String(issDay));})
        await allure.step("Wybieram miesiąc wydania paszportu", async () => {
            await this.passportMonthOfIssue.selectOption(String(issMonth));})
        await allure.step("Wybieram rok wydania paszportu", async () => {
            await this.passportYearOfIssue.selectOption(String(issYear));})
        await allure.step("Wybieram dzień wygaśnięcia paszportu", async () => {
            await this.passportDayOfExpiry.selectOption(String(expDay));})
        await allure.step("Wybieram miesiąc wygaśnięcia paszportu", async () => {
            await this.passportMonthOfExpiry.selectOption(String(expMonth));})
        await allure.step("Wybieram rok wygaśnięcia paszportu", async () => {
            await this.passportYearOfExpiry.selectOption(String(expYear));})
    }

    async fillInAddressInfo(streetAddress: string, houseNumber: string, apartmentNumber: string, zipCode: string, city: string, country: string, phoneNumber: string){
        await allure.step("Wpisuję nazwę ulicy zamieszkania", async () => {
            await this.streetAddressInput.fill(streetAddress);})
        await allure.step("Wpisuję numer domu zamieszkania", async () => {
            await this.houseNumberAddressInput.fill(houseNumber);})
        await allure.step("Wpisuję numer mieszkania zamieszkania", async () => {
            await this.apartmentNumberInput.fill(houseNumber);})
        await allure.step("Wpisuję kod pocztowy zamieszkania", async () => {
            await this.zipCodeAddressInput.fill(zipCode);})
        await allure.step("Wpisuję miasto zamieszkania", async () => {
            await this.cityAddressInput.fill(city);})
        await allure.step("Wybieram państwo zamieszkania", async () => {
            await this.countryAddressASelect.selectOption({value : country});})
        await allure.step("Wpisuję numer telefonu paxa", async () => {
            await this.applicantPhoneNumber.fill("123456789");})
    }

    async checkNoAdditionalProductsInfo(){
        await allure.step("Zaznaczam, że nie chcę ubezpieczenia", async () => {
            await this.notWantInsurance.click({force : true});})
        await allure.step("Zaznaczam, że nie chcę fast tracka", async () => {
            await this.notWantFastTrack.click({force : true});})
        await allure.step("Zaznaczam, że nie chcę denial protection", async () => {
            await this.notWantDenialProtection.click({ force : true});})
    }

    async addInsurance(startDate: number, endDate: number){
        await allure.step("Zaznaczam, że chcę ubezpieczenie", async () => {
            await this.wantInsurance.click({force : true});})
        await allure.step("Wybieram datę początkowego ubezpieczenia", async () => {
            await this.insuranceStartDate.click();
            await this.page.locator(`(//a[normalize-space()='${startDate}'])`).first().click();})    
        await allure.step("Wybieram końcową datę ubezpieczenia", async () => {
            await this.insuranceEndDate.click();
            await this.page.locator(`(//a[normalize-space()='${endDate}'])`).first().click();})  
        await allure.step("Zaznaczam termsy signal iduny", async () => {
            await this.signalIdunaTermsAccept.click({force : true});}) 
        await allure.step("Zaznaczam termsy ubezpieczenia", async () => {
            await this.insuranceTerms.click({force : true});})                 
    }

    async addFastTrack(arrvialTime: string, flightNumber: string){
        await allure.step("Zaznaczam, że chcę fast tracka", async () => {
            await this.wantFastTrask.click({force : true});})
        await allure.step("Wpisuję godzinę wylotu", async () => {
            await this.arrivalTimeFT.fill(arrvialTime);})
        await allure.step("Wpisuję numer lotu", async () => {
            await this.flightNumberFT.fill(flightNumber);})
    }

    async addDenialProtcetion(){
        await allure.step("Zaznaczam, że chcę denial protection", async () => {
            await this.wantDenialProtection.click({force : true});})
    }

    async clickApplyButton(){
        await allure.step("Klikam przycisk apply", async () => {
            await this.applyButton.click();})
    }
}
