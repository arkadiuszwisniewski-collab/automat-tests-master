import { Locator, Page, expect } from "@playwright/test";
import {Day, Month, Year} from "../../data/calendar";
import * as allure from "allure-js-commons";

export class EvisaKenyaPageForm {
    readonly page: Page;
    readonly givesName: Locator;
    readonly surname: Locator;
    readonly eMail: Locator;
    readonly confirmEmail: Locator;
    readonly bDay: Locator;
    readonly bMonth: Locator;
    readonly bYear: Locator;
    readonly bCountry: Locator;
    readonly bCity: Locator;
    readonly nationality: Locator;
    readonly genderMale: Locator;
    readonly genderFemale: Locator;
    readonly maritalStatus: Locator;
    readonly spouseName: Locator;
    readonly spousePhone: Locator;
    readonly profession: Locator;
    readonly allTerms: Locator;
    readonly termsAndConditions: Locator;
    readonly marketingTerms: Locator;
    readonly nextButton: Locator;
    readonly purposeOfVisit: Locator;
    readonly destinationCountry: Locator;
    readonly returningViaKenya: Locator;
    readonly portOfArrival: Locator;
    readonly plannedDateOfArrival: Locator;
    readonly plannedDateOfDeparture: Locator;
    readonly passportNumber: Locator;
    readonly countryTerritoryOfIssue: Locator;
    readonly issuingAuthority: Locator;
    readonly passportIssueDay: Locator;
    readonly passportIssueMonth: Locator;
    readonly passportIssueYear: Locator;
    readonly passportExpireDay: Locator;
    readonly passportExpireMonth: Locator;
    readonly passportExpireYear: Locator;
    readonly houseNoStreet: Locator;
    readonly villageTown: Locator;
    readonly country: Locator;
    readonly provinceState: Locator;
    readonly zipCode: Locator;
    readonly phoneNumber: Locator;
    readonly fatherName: Locator;
    readonly motherName: Locator;
    readonly fullName: Locator;
    readonly telephoneNumber: Locator;
    readonly accommodation: Locator;
    readonly dateAccomodation: Locator;
    readonly duration: Locator;
    readonly beenIntoKenya: Locator;
    readonly beenIntoCountry: Locator;
    readonly beenConvicted: Locator;
    readonly bringingIntoRepublicKenya: Locator;
    readonly doYouHaveInsurance: Locator;
    readonly acceptInsuranceCheckBox: Locator; 
    readonly startDateInsurance: Locator;
    readonly returnDateInsurance: Locator;
    readonly acceptInsurancePrice: Locator;
    readonly acceptInsuranceTerms: Locator;
    readonly denyFastTrack: Locator;
    readonly enablePriorityProcessing: Locator;
    readonly skipPriorityProcessing: Locator;
    readonly acceptFastTrack: Locator;
    readonly arrivalTimeFastTrack: Locator;
    readonly flightNumberFastTrack: Locator;
    readonly currentlySufferingTuberculosis: Locator;
    readonly addInsurance: Locator;
    readonly toBeProtected: Locator;
    readonly acceptToBeProtected: Locator;
    readonly submitButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.givesName = page.locator('#form-field-name');
        this.surname = page.locator('#form-field-surname');
        this.eMail = page.locator('#form-field-contact-email');
        this.confirmEmail = page.locator('#form-field-contact-email-repeat');
        this.bDay = page.locator('#form-field-birth-day');
        this.bMonth = page.locator('#form-field-birth-month');
        this.bYear = page.locator('#form-field-birth-year');
        this.bCountry = page.locator('#form-field-birth-country');
        this.bCity = page.locator('#form-field-birth-place');
        this.nationality = page.locator('#form-field-nationality');
        this.genderMale = page.locator("(//div[@class='radio-checked'])[3]");
        this.genderFemale = page.locator("(//div[@class='radio-checked'])[4]");
        this.maritalStatus = page.locator('#form-field-marital-status');
        this.spouseName = page.locator('#form-field-spouse-name');
        this.spousePhone = page.locator('#form-field-spouse-phone');
        this.profession = page.locator('#form-field-profession');
        this.allTerms = page.locator("(//div[@class='radio-checked'])[5]");
        this.termsAndConditions = page.locator("(//div[@class='radio-checked'])[6]");
        this.marketingTerms = page.locator("(//div[@class='radio-checked'])[7]");
        this.nextButton = page.locator('.step-btn');
        this.purposeOfVisit = page.locator('#form-field-dov-purpose');
        this.destinationCountry = page.locator('#form-field-dov-purpose-destination-country-new');
        this.returningViaKenya = page.locator("(//div[@class='radio-checked'])[9]")
        this.portOfArrival = page.locator('#form-field-port-of-arrival');
        this.plannedDateOfArrival = page.locator('#form-field-date-of-arrival');
        this.plannedDateOfDeparture = page.locator('#form-field-date-of-departure');
        this.passportNumber = page.locator('#form-field-passport-number');
        this.countryTerritoryOfIssue = page.locator('#form-field-passport-country');
        this.issuingAuthority = page.locator('#form-field-passport-issuedby');
        this.passportIssueDay = page.locator('#form-field-passport-date-day');
        this.passportIssueMonth = page.locator('#form-field-passport-date-month');
        this.passportIssueYear = page.locator('#form-field-passport-date-year');
        this.passportExpireDay = page.locator('#form-field-passport-expire-day');
        this.passportExpireMonth = page.locator('#form-field-passport-expire-month');
        this.passportExpireYear = page.locator('#form-field-passport-expire-year');
        this.houseNoStreet = page.locator('#form-field-applicant-adress-street');
        this.villageTown = page.locator('#form-field-applicant-adress-town');
        this.country = page.locator('#form-field-applicant-adress-country');
        this.provinceState = page.locator('#form-field-applicant-adress-province');
        this.zipCode = page.locator('#form-field-applicant-adress-zip-code');
        this.phoneNumber = page.locator('#form-field-contact-phone');
        this.fatherName = page.locator('#form-field-father-name');
        this.motherName = page.locator('#form-field-mother-name');
        this.fullName = page.locator('#form-field-emergency-person-name');
        this.telephoneNumber = page.locator('#form-field-emergency-person-phone');
        this.accommodation = page.locator('#form-field-pos-india-reference');
        this.dateAccomodation = page.locator("//input[@id='form-field-other-countries-date']");
        this.duration = page.locator('#form-field-other-countries-duration');
        this.beenIntoKenya = page.locator("(//div[contains(@class,'radio-checked')])[13]");
        this.beenIntoCountry = page.locator("(//div[contains(@class,'radio-checked')])[15]");
        this.beenConvicted = page.locator("(//div[contains(@class,'radio-checked')])[17]");
        this.bringingIntoRepublicKenya = page.locator("(//div[contains(@class,'radio-checked')])[19]");
        this.doYouHaveInsurance = page.locator("(//div[contains(@class,'radio-checked')])[21]");
        this.currentlySufferingTuberculosis = page.locator("(//div[contains(@class,'radio-checked')])[23]");
        this.acceptInsuranceCheckBox = page.locator("(//div[contains(@class,'radio-checked')])[24]");
        this.startDateInsurance = page.locator("#form-field-travel-insurance-start-date");
        this.returnDateInsurance = page.locator("#form-field-travel-insurance-end-date");
        this.addInsurance = page.locator("(//div[contains(@class,'radio-checked')])[25]");
        this.acceptInsurancePrice = page.locator("(//div[@class='indicator'])[1]");
        this.acceptInsuranceTerms = page.locator("(//div[@class='radio-checked'])[26]");
        this.denyFastTrack = page.locator("(//div[@class='radio-checked'])[28]")
        this.acceptFastTrack = page.locator("(//div[@class='radio-checked'])[27]");
        this.arrivalTimeFastTrack = page.locator("#form-field-flight-time");
        this.flightNumberFastTrack = page.locator("#form-field-flight-number");
        this.toBeProtected = page.locator("(//div[@class='radio-checked'])[30]");
        this.enablePriorityProcessing = page.locator("(//div[@class='radio-checked'])[31]");
        this.skipPriorityProcessing = page.locator("(//div[@class='radio-checked'])[32]");
        this.acceptToBeProtected = page.locator("(//div[@class='radio-checked'])[29]");
        this.submitButton = page.locator('#submitform');
    }
    async BasicInfo(name: string, surname: string, email: string, confirmEmail: string, bDay: number, bMonth: number, bYear: number){

        const xMonths = Month(bMonth);
        const xDay = Day(bDay);
        const xYear = Year(bYear);

        await allure.step("Wpisuję imię", async () => { 
            await this.givesName.fill(name);})
        await allure.step("Wpisuję nazwisko", async () => { 
            await this.surname.fill(surname);})
        await allure.step("Wpisuję email", async () => { 
            await this.eMail.fill(email);})
        await allure.step("Wpisuję powtórzony email", async () => { 
            await this.confirmEmail.fill(email);})
        await allure.step("Wpisuję dzień urodzenia", async () => { 
            await this.bDay.selectOption(String(xDay));})
        await allure.step("Wpisuję miesiąc urodzenia", async () => {
            await this.bMonth.selectOption(String(xMonths));})
        await allure.step("Wpisuję rok urodzenia", async () => {
            await this.bYear.selectOption(String(xYear));})
    }

    async PersonalDetails(country:string, city: string, marital: string, profession: string, maritalName: string, maritalPhone: string ) {
        await allure.step("Wpisuję kraj", async () => { 
            await this.bCountry.selectOption(country);})
        await allure.step("Wpisuję miasto", async () => {
            await this.bCity.fill(city);})
        await allure.step("Wpisuję narodowość", async () => {
            await this.nationality.selectOption(country);})
        await allure.step("Wybieram płeć", async () => {
            await this.genderMale.click();})
        await allure.step("Wybieram stan cywilny", async () => {
            await this.maritalStatus.selectOption(marital);})
        await allure.step("Wpisuję imię męża/żony", async () => {
            await this.spouseName.fill(maritalName);})
        await allure.step("Wpisuję numer telefonu męża/żony", async () => {
            await this.spousePhone.fill(maritalPhone);})    
        await allure.step("Wybieram zawód", async () => {
            await this.profession.fill(profession);})
    }

    async Terms() {
    await allure.step("Akceptuję wszystkie warunki użykowania", async () => {
        await this.allTerms.click();})
    }

    async TravelDetails(visaType: string, country: string, port: string, plannedArival: number, plannedDeparture: number) {
        await allure.step("Klikam przycisk next", async () => { 
            await this.nextButton.click();})
        await allure.step("Wybieram cel wizyty", async () => {
            await this.purposeOfVisit.selectOption(visaType);})
        await allure.step("Wybieram miejsce wyjazdu", async () => {
            await this.portOfArrival.selectOption(port);})
        await allure.step("Wybieram planowaną date przylotu", async () => {
            await this.plannedDateOfArrival.click();
            await this.page.getByRole('link', { name:`${plannedArival}`}).first().click();})
        await allure.step("Wybieram planowaną date wyjazdu", async () => {
            await this.plannedDateOfDeparture.click();
            await this.page.getByRole('link', { name:`${plannedDeparture}`}).first().click();})
    }

    async PassportDetails(passNumber: string, country: string, issuingAuth: string, passportIssueDay: number, passportIssueMonth: number, passportIssueYear: number, passportExpireDay: number, passportExpireMonth: number, passportExpireYear: number) {
        
        const isiueMonth = Month(passportIssueMonth);
        const isiueDay = Day(passportIssueDay);
        const isiueYear = Year(passportIssueYear);
        const expiryDay = Day(passportExpireDay);
        const expiryMonth = Month(passportExpireMonth);
        const expiryYear = Year(passportExpireYear);
    
        await allure.step("Wpisuję numer paszportu", async () => {
            await this.passportNumber.fill(passNumber);})
        await allure.step("Wybieram kraj wydania paszportu", async () => {
            await this.countryTerritoryOfIssue.selectOption(country);})
        await allure.step("Wpisuję miejsce wydania paszportu", async () => {
            await this.issuingAuthority.fill(issuingAuth);})
        await allure.step("Wybieram dzień wydania paszportu", async () => {    
            await this.passportIssueDay.selectOption(String(isiueDay));})
        await allure.step("Wybieram miesiąc wydania paszportu", async () => { 
            await this.passportIssueMonth.selectOption(String(isiueMonth));})
        await allure.step("Wybieram rok wydania paszportu", async () => {     
            await this.passportIssueYear.selectOption(String(isiueYear));})
        await allure.step("Wybieram dzień wygaśnięcia paszportu", async () => {     
            await this.passportExpireDay.selectOption(String(expiryDay));})
        await allure.step("Wybieram miesiąc wygaśnięcia paszportu", async () => {     
            await this.passportExpireMonth.selectOption(String(expiryMonth));})
        await allure.step("Wybieram rok wygaśnięcia paszportu", async () => {     
            await this.passportExpireYear.selectOption(String(expiryYear));})
    }

    async ApplicantResidence(houseStreet: string, city: string, country: string, state: string, zip: string, phone: string) {
        await allure.step("Wpisuję numer domu", async () => {
            await this.houseNoStreet.fill(houseStreet);})
        await allure.step("Wpisuję miasto zamieszkania", async () => {
            await this.villageTown.fill(city);})
        await allure.step("Wybieram kraj zamieszkania", async () => {
            await this.country.selectOption(country);})
        await allure.step("Wpisuję prowincję", async () => {
            await this.provinceState.fill(state);})
        await allure.step("Wpisuję kod pocztowy", async () => {
            await this.zipCode.fill(zip);})
        await allure.step("Wpisuję numer telefonu", async () => {
            await this.phoneNumber.fill(phone);})
    }

    async FamilyDetails(father:string, mother:string){
        await allure.step("Wpisuję imię ojca", async () => {
            await this.fatherName.fill(father);})
        await allure.step("Wpisuję imię matki", async () => {    
            await this.motherName.fill(mother);})
    }

    async AdditionalDetails(accommod: string, duration:string){
        await allure.step("Wybieram szczegółowe informacje kogo odwiedzam w Kednii", async () => {
            await this.accommodation.selectOption(accommod);})
        await allure.step("Wpisuję czas trwania podróży", async () => {
            await this.duration.fill(duration);})
        await allure.step("Zaznaczam odpowiedź na pytanie czy kiedykolwiek odmówiono Ci wyjazdu do Kenii", async () => {    
            await this.beenIntoKenya.click();})
        await allure.step("Zaznaczam odpowiedź na pytanie czy kiedykolwiek odmówiono Ci wyjazdu do innego kraju", async () => {    
            await this.beenIntoCountry.click();})
        await allure.step("Zaznaczam odpowiedź na pytanie czy kiedykolwiek byłeś aresztowany", async () => {
            await this.beenConvicted.click();})
    }

    async CustomsDeclaration(){
        await allure.step("Zaznaczam deklaracje czy przywozisz do Kenii walute", async () => {
            await this.bringingIntoRepublicKenya.click();})
        await allure.step("Zaznaczam deklaracje czy posiadasz ubezpieczenie podróżne", async () => {    
            await this.doYouHaveInsurance.click();})
    }

    async HealthDeclaration(){
        await allure.step("Zaznaczam opcje zdrowotna czy obecnie chorujesz na gruźlicę", async () => {
            await this.currentlySufferingTuberculosis.click();})
    }

    async DenialProducts(){
        await allure.step("Zaznaczam odpowiedź 'no' na pytanie czy chcesz dodać ubezpieczenie", async () => {
            await this.addInsurance.click();})
        await allure.step("Zaznaczam odpowiedź 'no' na pytanie czy chcesz chronić swój wniosek", async () => {    
            await this.toBeProtected.click();})
        await allure.step("Zaznaczam odpowiedź 'no' na pytanie czy chcesz szybkie przetwarzanie na swój wniosek", async () => {    
            await this.skipPriorityProcessing.click();})
        await allure.step("Zaznaczam odpowiedź 'no' na pytanie czy chcesz dodać fast tracka", async () => {    
            await this.denyFastTrack.click();})    
    }

    async AcceptProducts(startDate: number, endDate: number, arrivalTime: string, flightNumber: string){
        await allure.step("Zaznaczam odpowiedź 'yes' na pytanie czy chcesz dodać ubezpieczenie", async () => {
            await this.acceptInsuranceCheckBox.click();})
        await allure.step("Wybieram date rozpoczącia ubezpieczenia", async () => {
            await this.startDateInsurance.click();
            await this.page.locator(`(//a[@class='ui-state-default'])[${startDate}]`).click();})
        await allure.step("Wybieram date zakończenia ubezpieczenia", async () => {
            await this.returnDateInsurance.click();
            await this.page.getByRole('link', { name:`${endDate}`}).nth(1).click();})
        await allure.step("Akcpetuję warunku ubezpieczenia", async () => {
            await this.acceptInsurancePrice.click();})
        await allure.step("Akcpetuję termsy ubezpieczenia", async () => {
            await this.acceptInsuranceTerms.click();})  
        await allure.step("Zaznaczam odpowiedź 'yes' na pytanie czy chcesz dodać FastTracka", async () => {
            await this.acceptFastTrack.click();})
        await allure.step("Wybieram godzinę dla FastTracka", async () => {
            await this.arrivalTimeFastTrack.fill(arrivalTime);})  
        await allure.step("Wpisuję numer lotu dla FastTracka", async () => {
            await this.flightNumberFastTrack.click();
            await this.flightNumberFastTrack.fill(flightNumber);})
        await allure.step("Zaznaczam odpowiedź 'yes' na pytanie czy chcesz chronić swój wniosek", async () => {
            await this.acceptToBeProtected.click();}) 
        await allure.step("Zaznaczam odpowiedź 'yes' na pytanie czy chcesz szybkie przetwarzanie na swój wniosek", async () => {    
            await this.enablePriorityProcessing.click();})       
    }

    async ApplyButton(date: number){
        await allure.step("Klikam przycisk apply", async () => {
            await this.submitButton.click();})
            await this.page.getByRole('link', { name:`${date}`}).nth(1).click();
        await allure.step("Wysyłam wniosek", async () => {
            await this.submitButton.click();})
    }
};
