import { Locator, Page } from "@playwright/test";
import {Day, Month, Year} from "../../data/calendar";
import * as allure from "allure-js-commons";

export class EtacanadaonlineForm{
    readonly page: Page;
    readonly purposeOfStayCanada: Locator;
    readonly portOfArrival: Locator;
    readonly name: Locator;
    readonly surname: Locator;
    readonly email: Locator;
    readonly confirmEmail: Locator;
    readonly birthDay: Locator;
    readonly birthMonth: Locator;
    readonly birthYear: Locator;
    readonly countryBirth: Locator;
    readonly cityBirth: Locator;
    readonly maritalStatus: Locator;
    readonly genderChecked: Locator;
    readonly streetAddress: Locator;
    readonly houseNumber: Locator;
    readonly zipCode: Locator;
    readonly city: Locator;
    readonly apartmentNumber: Locator;
    readonly contactCountry: Locator;
    readonly phoneNumber: Locator;
    readonly beenToCanadaQuestion: Locator;
    readonly passportNumber: Locator;
    readonly nationality: Locator;
    readonly passportDateDay: Locator;
    readonly passportDateMonth: Locator;
    readonly passportDateYear: Locator;
    readonly passportExpireDay: Locator;
    readonly passportExpireMonth: Locator;
    readonly passportExpireYear: Locator;
    readonly additionalCitizenship: Locator;
    readonly fillingForChildQuestion: Locator;
    readonly occupation: Locator;
    readonly questionHaveYouEverBeen: Locator;
    readonly questionHaveYouEverCommitted: Locator;
    readonly questionDiseases: Locator;
    readonly questionTripWillBeSoon: Locator;
    readonly insuranceNo: Locator;
    readonly insuranceYes: Locator;
    readonly insuranceStartDate: Locator;
    readonly insuranceDayToClick: Locator;
    readonly insuranceEndDate: Locator;
    readonly insuranceEndDateToClick: Locator;
    readonly insuranceCheckbox: Locator;
    readonly insuranceTerms: Locator;
    readonly fastTrackNo: Locator;
    readonly fastTrackYes: Locator;
    readonly fastTrackTime: Locator;
    readonly fastTrackFlightNumber: Locator;
    readonly denialProtectionNo: Locator;
    readonly denialProtectionYes: Locator;
    readonly expressProcessingNo: Locator;
    readonly expressProcessingYes: Locator;
    readonly acceptTermsOfService: Locator;
    readonly buttonAccept: Locator;
    readonly eePayment: Locator;
    readonly buttonPayment: Locator;
    readonly thxPage: Locator;
    readonly status: Locator;



    constructor(page:Page){
        this.page = page;
        this.purposeOfStayCanada = page.locator('#form-field-visa-type');
        this.portOfArrival = page.locator('#form-field-port-of-arrival');
        this.name = page.locator('#form-field-name');
        this.surname = page.locator('#form-field-surname');
        this.email = page.locator('#form-field-contact-email');
        this.confirmEmail = page.locator('#form-field-contact-email-repeat');
        this.birthDay = page.locator('#form-field-birth-day');
        this.birthMonth = page.locator('#form-field-birth-month');
        this.birthYear = page.locator('#form-field-birth-year');
        this.countryBirth = page.locator('#form-field-birth-country');
        this.cityBirth = page.locator('#form-field-birth-place');
        this.maritalStatus = page.locator('#form-field-marital-status');
        this.genderChecked = page.locator("(//div[@class='radio-checked'])[2]");
        this.streetAddress = page.locator('#form-field-contact-street');
        this.houseNumber = page.locator('#form-field-contact-house-number');
        this.apartmentNumber = page.locator('#form-field-contact-apartment-number')
        this.zipCode = page.locator('#form-field-contact-zip-code');
        this.city = page.locator('#form-field-contact-city');
        this.contactCountry = page.locator('#form-field-contact-country');
        this.phoneNumber = page.locator('#form-field-contact-phone');
        this.beenToCanadaQuestion = page.locator("(//div[@class='radio-checked'])[5]");
        this.passportNumber = page.locator('#form-field-passport-number');
        this.nationality = page.locator('#form-field-passport-country');
        this.passportDateDay = page.locator('#form-field-passport-date-day');
        this.passportDateMonth = page.locator('#form-field-passport-date-month');
        this.passportDateYear = page.locator('#form-field-passport-date-year');
        this.passportExpireDay = page.locator('#form-field-passport-expire-day');
        this.passportExpireMonth = page.locator('#form-field-passport-expire-month');
        this.passportExpireYear = page.locator('#form-field-passport-expire-year');
        this.additionalCitizenship = page.locator("(//div[@class='radio-checked'])[11]");
        this.fillingForChildQuestion = page.locator("(//div[@class='radio-checked'])[13]");
        this.occupation = page.locator('#form-field-employment-profession');
        this.questionHaveYouEverBeen = page.locator("(//div[@class='radio-checked'])[15]");
        this.questionHaveYouEverCommitted = page.locator("(//div[@class='radio-checked'])[17]");
        this.questionDiseases = page.locator("(//div[@class='radio-checked'])[19]");
        this.questionTripWillBeSoon = page.locator("(//div[@class='radio-checked'])[25]");
        this.insuranceYes = page.locator("(//div[@class='radio-checked'])[26]");
        this.insuranceNo = page.locator("(//div[@class='radio-checked'])[27]");
        this.insuranceStartDate = page.locator("#form-field-travel-insurance-start-date");
        this.insuranceDayToClick = page.locator("(//table[@class='ui-datepicker-calendar'])[2]");
        this.insuranceEndDate = page.locator("#form-field-travel-insurance-end-date");
        this.insuranceEndDateToClick = page.locator("(//table[@class='ui-datepicker-calendar'])[2]");
        this.insuranceCheckbox =  page.locator('(//input[@name="form[travel-insurance-answer]"])[1]');
        this.insuranceTerms = page.locator("(//div[@class='radio-checked'])[28]");
        this.fastTrackYes = page.locator("(//div[@class='radio-checked'])[29]");
        this.fastTrackNo = page.locator("(//div[@class='radio-checked'])[30]");
        this.fastTrackTime = page.locator("#form-field-flight-time");
        this.fastTrackFlightNumber = page.locator("#form-field-flight-number");
        this.denialProtectionNo = page.locator("(//div[@class='radio-checked'])[33]");
        this.denialProtectionYes = page.locator("(//div[@class='radio-checked'])[32]");
        this.expressProcessingNo = page.locator("(//div[@class='radio-checked'])[35]");
        this.expressProcessingYes = page.locator("(//div[@class='radio-checked'])[34]");
        this.acceptTermsOfService = page.locator("(//div[@class='radio-checked'])[36]");
        this.buttonAccept = page.locator("//button[@type='submit']");
    }

    async TravelDetails(purposeOfStay: string, portOfArrival: string)
    {
        await allure.step("Wybieram purpose for travel", async () => {
            await this.purposeOfStayCanada.isEditable();
            await this.purposeOfStayCanada.selectOption(purposeOfStay);})
        // await allure.step("Wybieram port lotniczy", async () => {
        //     await this.portOfArrival.selectOption(portOfArrival);})
    }

    async PersonalDetails(name: string, surname: string, email: string, confirmEmail: string, birthDay: number, birthMonth: number, birthYear: number, 
        countryBirth: string, cityBirth: string, maritalStatus: string)
    {
        const xMonths = Month(birthMonth);
        const xDay = Day(birthDay);
        const xYear = Year(birthYear);

        await allure.step("Wpisuję mię", async () => {
            await this.name.fill(name);})
        await allure.step("Wpisuję nazwisko", async () => {
            await this.surname.fill(surname);})
        await allure.step("Wpisuję maila", async () => {
            await this.email.fill(email);})
        await allure.step("Wpisuję potwierdzenie maila", async () => {
            await this.confirmEmail.fill(confirmEmail);})
        await allure.step("Wybieram datę urodzenia", async () => {
            await this.birthDay.selectOption(String(xDay));
            await this.birthMonth.selectOption(String(xMonths));
            await this.birthYear.selectOption(String(xYear));
        })
        await allure.step("Wybieram kraj urodzenia", async () => {
            await this.countryBirth.selectOption(countryBirth);})
        await allure.step("Wpisuję miasto urodzenia", async () => {
            await this.cityBirth.fill(cityBirth);})
        await allure.step("Wybieram stan cywilny", async () => {
            await this.maritalStatus.selectOption(maritalStatus);})
        await allure.step("Wybieram płeć", async () => {
            await this.genderChecked.first().click();})
    }

    async ContactDetails(streetAddress: string, houseNumber: string, apartmentNumber: string, zipCode: string, city: string, contactCountry: string, phoneNumber: string)  
    {
        await allure.step("Wpisuję nazwę ulicy", async () => {
            await this.streetAddress.fill(streetAddress);})
        await allure.step("Wpisuję numer domu", async () => {
            await this.houseNumber.fill(houseNumber);})
        await allure.step("Wpisuję numer mieszkania", async () => {
            await this.apartmentNumber.fill(apartmentNumber);})
        await allure.step("Wpisuję kod pocztowy", async () => {
            await this.zipCode.fill(zipCode);})
        await allure.step("Wpisuję miasto zamieszkania", async () => {
            await this.city.fill(city);})
        await allure.step("Wybieram kraj zamieszkania", async () => {
            await this.contactCountry.selectOption(contactCountry);})
        await allure.step("Wpisuję numer telefonu", async () => {
            await this.phoneNumber.fill(phoneNumber);})
        await allure.step("Wybieram czy byłem już w Kanadzie", async () => {
            await this.beenToCanadaQuestion.click();})
    }


    async PassportDetails(passportNumber: string, nationality: string, passportDateDay: number, passportDateMonth: number, passportDateYear: number,
        passportExpireDay: number, passportExpireMonth: number, passportExpireYear: number)
    { 
        const passIssDay = Day(passportDateDay);
        const passIssMonth = Month(passportDateMonth);
        const passIssYear = Year(passportDateYear);
        const passExpDay = Day(passportExpireDay);
        const passExpMonth = Month(passportExpireMonth);
        const passExpYear = Year(passportExpireYear);

        await allure.step("Wpisuję numer paszportu", async () => {
            await this.passportNumber.fill(passportNumber);})
        await allure.step("Wybieram narodowość", async () => {
            await this.nationality.selectOption(nationality);})
        await allure.step("Wybieram datę wydania paszportu", async () => {
            await this.passportDateDay.selectOption(String(passIssDay));
            await this.passportDateMonth.selectOption(String(passIssMonth));
            await this.passportDateYear.selectOption(String(passIssYear));
        })
        await allure.step("Wybieram datę wygaśnięcia paszportu", async () => {
            await this.passportExpireDay.selectOption(String(passExpDay));
            await this.passportExpireMonth.selectOption(String(passExpMonth));
            await this.passportExpireYear.selectOption(String(passExpYear));
        })
        await allure.step("Odpowiadam, czy mam dodatkowe obywatelstwo", async () => {
            await this.additionalCitizenship.click();})
    } 

    async EmploymentAndChildInformation(occupation: string){
        await allure.step("Wybieram czy uzupełniałem formularz za dziecko", async () => {
            await this.fillingForChildQuestion.click();})
        await allure.step("Wybieram zawód", async () => {
            await this.occupation.selectOption(occupation);})
    }

    async BackgroundQuestions()
    {
        await allure.step("Wybieram czy kiedykolwiek odmówiono mi wizy do Kanady", async () => {
            await this.questionHaveYouEverBeen.click();})
        await allure.step("Wybieram czy jestem kryminalistą", async () => {
            await this.questionHaveYouEverCommitted.click();})
        await allure.step("Wybieram czy mam choroby", async () => {
            await this.questionDiseases.click();})
        await allure.step("Wybieram czy data wylotu jest bliska", async () => {
            await this.questionTripWillBeSoon.click();})
    } 

    async DoNotChooseAdditionalProcducts(){
        await allure.step("Wybieram, że nie chcę ubezpieczenia", async () => {
            await this.insuranceNo.click();})
        await allure.step("Wybieram, że nie chcę denial protection", async () => {
            await this.denialProtectionNo.click();})
        await allure.step("Wybieram, że nie chcę express processing", async () => {
            await this.expressProcessingNo.click();})
    }

    async AddInsurance(){
        await allure.step("Wybieram ubezpieczenie na tak", async () => {
            await this.insuranceYes.click();})
        await allure.step("Wybieram datę początkową ubezpieczenia", async () => {
            await this.insuranceStartDate.click();
            await this.insuranceDayToClick.click();
        })
        await allure.step("Wybieram końcową datę ubezpieczenia", async () => {
            await this.insuranceEndDate.click();
            await this.insuranceEndDateToClick.click();
        })
        await allure.step("Wybieram, że jestem świadomy że biorę ubezpieczenie", async () => {
            await this.insuranceCheckbox.click();})
        await allure.step("Zaznaczam termsy ubezpieczenia", async () => {
            await this.insuranceTerms.click();})
    }

    async AddFastTrack(fastTrackTime: string, fastTrackFlightNumber: string){
        await allure.step("Wybieram fast tracka", async () => {
            await this.fastTrackYes.click();})
        await allure.step("Uzupełniam godzinę wylotu fast track", async () => {
            await this.fastTrackTime.fill(fastTrackTime);})
        await allure.step("Wpisuję numer lotu fast track", async () => {
            await this.fastTrackFlightNumber.fill(fastTrackFlightNumber);})
    }

    async AddDenialProtection(){
        await allure.step("Zaznaczam denial protection", async () => {
            await this.denialProtectionYes.click();})
    }

    async AddExpressProcessing(){
        await allure.step("Zaznaczam express processing", async () => {
            await this.expressProcessingYes.click();})
    }

    async AcceptAllTerms(){        
        await allure.step("Zaznaczam termsy", async () => {
            await this.acceptTermsOfService.click();})
    }

    async ClickSubmitButton(){
        await allure.step("Klikam przycisk apply", async () => {
        await this.buttonAccept.click();})
    }
}