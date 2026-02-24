import { Locator, Page } from "@playwright/test";
import {Day, Month, Year} from "../../data/calendar";
import * as allure from "allure-js-commons";

export class EtaAustraliaForm {
    readonly page: Page;
    readonly purposeOfStay: Locator;
    readonly plannedDateOfTravel: Locator;
    readonly plannedStartDateOfTravel: Locator;
    readonly passengerNationality: Locator;
    readonly portOfArrival: Locator;
    readonly givenName: Locator;
    readonly surname: Locator;
    readonly emailAddress: Locator;
    readonly confirmEmail: Locator;
    readonly bDay: Locator;
    readonly bMonth: Locator;
    readonly bYear: Locator;
    readonly countryOfBirth: Locator;
    readonly cityOfBirth: Locator;
    readonly maritalStatus: Locator;
    readonly gender: Locator;
    readonly passportNumber: Locator;
    readonly issuingAuthority: Locator;
    readonly passportIssueDay: Locator;
    readonly passportIssueMonth: Locator;
    readonly passportIssueYear: Locator;
    readonly passportExpireDay: Locator;
    readonly passportExpireMonth: Locator;
    readonly passportExpireYear: Locator;
    readonly previousVisaQuestion: Locator;
    readonly streetAddress: Locator;
    readonly houseNumber: Locator;
    readonly apartmentNumber: Locator;
    readonly zipCode: Locator;
    readonly city: Locator;
    readonly province: Locator;
    readonly country: Locator;
    readonly phoneNumber: Locator;
    readonly arrestedQuestionNo: Locator;
    readonly chargedQuestionNo: Locator;
    readonly insuranceQuestionNo: Locator;
    readonly insuranceQuestionYes: Locator;
    readonly travelInsurance: Locator;
    readonly travelStartInsurance: Locator;
    readonly travelEndInsurance: Locator;
    readonly travelReturnInsurance: Locator;
    readonly acceptInsurance: Locator;
    readonly acceptSiduna: Locator;
    readonly fastTrack: Locator;
    readonly fastTrackNo: Locator;
    readonly arrivalTime: Locator;
    readonly flightNumber: Locator;
    readonly denialQuestionNo: Locator;
    readonly denialQuestionYes: Locator;
    readonly expressQuestionYes: Locator;
    readonly expressQuestionNo: Locator;
    readonly acceptAllTermsConditions: Locator;
    readonly apply: Locator;
  
    constructor(page: Page){
      
    this.page = page;
    this.purposeOfStay = page.locator('#form-field-travel-purpose');
    this.plannedDateOfTravel = page.locator('#form-field-flight-date');
    this.plannedStartDateOfTravel = page.getByRole('link', { name: '15' }).nth(0)
    this.passengerNationality = page.locator('#form-field-passport-country');
    this.portOfArrival = page.locator('#form-field-port-of-arrival');
    this.givenName = page.locator('#form-field-name');
    this.surname = page.locator('#form-field-surname')
    this.emailAddress = page.locator('#form-field-contact-email');
    this.confirmEmail = page.locator('#form-field-contact-email-repeat');
    this.bDay = page.locator('#form-field-birth-day');
    this.bMonth = page.locator('#form-field-birth-month');
    this.bYear = page.locator('#form-field-birth-year');
    this.countryOfBirth = page.locator('#form-field-birth-country');
    this.cityOfBirth = page.locator('#form-field-birth-city');
    this.maritalStatus = page.locator('#form-field-additional-marital-status');
    this.gender = page.locator("(//div[@class='radio-checked'])[1]");
    this.passportNumber = page.locator('#form-field-passport-number');
    this.issuingAuthority = page.locator('#form-field-passport-issuing-authority');
    this.passportIssueDay = page.locator('#form-field-passport-date-day');
    this.passportIssueMonth = page.locator('#form-field-passport-date-month');
    this.passportIssueYear = page.locator('#form-field-passport-date-year');
    this.passportExpireDay = page.locator('#form-field-passport-expire-day');
    this.passportExpireMonth = page.locator('#form-field-passport-expire-month');
    this.passportExpireYear = page.locator('#form-field-passport-expire-year');
    this.previousVisaQuestion = page.locator('(//div[@class="radio-checked"])[5]');
    this.streetAddress = page.locator('#form-field-contact-street');
    this.houseNumber = page.locator('#form-field-contact-house-number');
    this.apartmentNumber = page.locator('#form-field-contact-apartment-number');
    this.zipCode = page.locator('#form-field-contact-zip-code');
    this.city = page.locator('#form-field-contact-city')
    this.province = page.locator('#form-field-contact-province');
    this.country = page.locator('#form-field-contact-country');
    this.phoneNumber = page.locator('#form-field-contact-phone');
    this.arrestedQuestionNo = page.locator('(//div[@class="radio-checked"])[29]');
    this.chargedQuestionNo = page.locator('(//div[@class="radio-checked"])[31]');
    this.insuranceQuestionNo = page.locator('(//div[@class="radio-checked"])[111]');
    this.insuranceQuestionYes = page.locator('(//div[@class="radio-checked"])[110]');
    this.travelInsurance = page.locator('#form-field-travel-insurance-start-date')
    this.travelStartInsurance = page.locator('(//a[normalize-space()=21])[1]');
    this.travelEndInsurance = page.locator('#form-field-travel-insurance-end-date')
    this.travelReturnInsurance = page.locator('(//a[normalize-space()=26])[1]');
    this.acceptInsurance =  page.locator('(//div[@class="radio-wrapper"])[112]');
    this.acceptSiduna = page.locator('(//div[@class="radio-wrapper"])[114]');
    this.fastTrack = page.locator('(//div[@class="radio-checked"])[113]');
    this.fastTrackNo = page.locator('(//div[@class="radio-checked"])[114]');
    this.arrivalTime = page.locator('#form-field-flight-time');
    this.flightNumber = page.locator('#form-field-flight-number');
    this.denialQuestionYes = page.locator('(//div[@class="radio-checked"])[115]');
    this.denialQuestionNo = page.locator('(//div[@class="radio-checked"])[116]');
    this.expressQuestionYes = page.locator('(//div[@class="radio-checked"])[117]');
    this.expressQuestionNo = page.locator('(//div[@class="radio-checked"])[118]');
    this.acceptAllTermsConditions = page.locator('(//div[@class="radio-checked"])[119]');
    this.apply =  page.locator('(//button[@type="submit"])');

  }

    async TravelDetails(purposeOfStay:string, passengerNationality:string, portOfArrival:string)

    {
        await allure.step("Wybieram narodowość", async () => {
          await this.passengerNationality.selectOption(passengerNationality);})
      await allure.step("Wpisuję powód podróży", async () => {
          await this.purposeOfStay.selectOption(purposeOfStay);})
      await allure.step("Klikam w kalendarz", async () => {
          await this.plannedDateOfTravel.click();})
      await allure.step("Wybieram datę podróży", async () => {
          await this.plannedStartDateOfTravel.click();})
      await allure.step("Wybieram port wjazdu", async () => {
          await this.portOfArrival.selectOption(portOfArrival);})
    }

    async PersonalDetails(givenName:string, surname:string, emailAddress:string, confirmEmail:string, bDay:number, bMonth:number, bYear:number,
      countryOfBirth:string, cityOfBirth:string, maritalStatus:string)

    {
      const xMonths = Month(bMonth);
      const xDay = Day(bDay);
      const xYear = Year(bYear);
      await allure.step("Wybieram imię", async () => {
           await this.givenName.fill(givenName);})
      await allure.step("Wybieram nazwisko", async () => {     
           await this.surname.fill(surname);})
      await allure.step("Wpisuję adres email", async () => { 
          await this.emailAddress.fill(emailAddress);})
      await allure.step("Wpisuję powtórnie adres email", async () => { 
          await this.confirmEmail.fill(confirmEmail);})
      await allure.step("Wybieram dzień urodzenia", async () => {
          await this.bDay.selectOption(String(xDay));})
      await allure.step("Wybieram miesiąc urodzenia", async () => {
          await this.bMonth.selectOption(String(xMonths));})
      await allure.step("Wybieram rok urodzenia", async () => {
          await this.bYear.selectOption(String(xYear));})
      await allure.step("Wybieram kraj urodzenia", async () => {
          await this.countryOfBirth.selectOption(countryOfBirth);})
      await allure.step("Wpisuję miasto urodzenia", async () => {
          await this.cityOfBirth.fill(cityOfBirth);})
      await allure.step("Wybieram stan cywilny", async () => {
          await this.maritalStatus.selectOption(maritalStatus);})
      await allure.step("Wybieram płeć", async () => {
          await this.gender.first().click();})
    }

    async PassportDetails(passportNumber:string, issuingAuthority:string, passportIssueDay:number, passportIssueMonth:number, passportIssueYear:number,
       passportExpireDay:number, passportExpireMonth:number, passportExpireYear:number)
    
    {
        const issueMonth = Month(passportIssueMonth);
        const issueDay = Day(passportIssueDay);
        const issueYear = Year(passportIssueYear);
        const expiryDay = Day(passportExpireDay);
        const expiryMonth = Month(passportExpireMonth);
        const expiryYear = Year(passportExpireYear);
      await allure.step("Wpisuję numer paszportu", async () => {
          await this.passportNumber.fill(passportNumber);})
      await allure.step("Wpisuję kraj wydania", async () => {
          await this.issuingAuthority.fill(issuingAuthority);})
      await allure.step("Wybieram dzień wydania", async () => {
          await this.passportIssueDay.selectOption(String(issueDay));})
      await allure.step("Wybieram miesiąc wydania", async () => {
          await this.passportIssueMonth.selectOption(String(issueMonth));})
      await allure.step("Wybieram rok wydania", async () => {
          await this.passportIssueYear.selectOption(String(issueYear));})
      await allure.step("Wybieram dzień końca ważności", async () => {
          await this.passportExpireDay.selectOption(String(expiryDay));})
      await allure.step("Wybieram miesiąc końca ważności", async () => {
          await this.passportExpireMonth.selectOption(String(expiryMonth));})
      await allure.step("Wybieram rok końca ważności", async () => {
          await this.passportExpireYear.selectOption(String(expiryYear));})
      await allure.step("Odpowiadam na pytanie czy korzystałem z tego paszportu przy pobycie w Australii", async () => {
          await this.previousVisaQuestion.click();})
    }

    async ContactDetails(streetAddress:string, houseNumber:string, apartmentNumber:string, zipCode:string, city:string, province:string, country:string, phoneNumber:string)

    { 
      await allure.step("Wpisuję nazwę ulicy", async () => {
          await this.streetAddress.fill(streetAddress);})
      await allure.step("Wpisuję numer domu", async () => {
          await this.houseNumber.fill(houseNumber);})
      await allure.step("Wpisuję numer apartamenu", async () => {
          await this.apartmentNumber.fill(apartmentNumber);})
      await allure.step("Wpisuję kod pocztowy", async () => {
          await this.zipCode.fill(zipCode);})
      await allure.step("Wpisuję nazwę miasta", async () => {
          await this.city.fill(city);})
      await allure.step("Wpisuję nazwę regionu", async () => {
          await this.province.fill(province);})
      await allure.step("Wybieram kraj", async () => {
          await this.country.selectOption(country);})
      await allure.step("Wpisuję numer telefonu", async () => {
          await this.phoneNumber.fill(phoneNumber);})
    }

    async BackgroundQuestions()

    { 
      await allure.step("Odpowiadam na pytanie o aresztowanie", async () => {
          await this.arrestedQuestionNo.click();})
      await allure.step("Odpowiadam na pytanie o oskarżenie", async () => {
          await this.chargedQuestionNo.click();})
    }

    async LastAdditionalQuestionsWithoutProducts()

    { 
      await allure.step("Odpowiadam na pytanie o ubezpieczenie", async () => {
          await this.insuranceQuestionNo.click();})
      await allure.step("Odpowiadam na pytanie o denial protection", async () => {
          await this.denialQuestionNo.click();})
      await allure.step("Odpowiadam na pytanie o fastTrack", async () => {
          await this.fastTrackNo.click();})    
      await allure.step("Odpowiadam na pytanie o express processing", async () => {
          await this.expressQuestionNo.click();})  
    }

    async AcceptConsentsAndSend()

    { 
      await allure.step("Zaznaczam zgodę na termsy", async () => {
          await this.acceptAllTermsConditions.click();})
      await allure.step("Przechodzę do płatności", async () => {
          await this.apply.click();})
    }

    async AddInsurance()

    {
      await allure.step("Zaznaczam ubezpieczenie", async () => {
          await this.insuranceQuestionYes.click();})
      await allure.step("Klikam w kalendarzyk", async () => {
          await this.travelInsurance.click();})
      await allure.step("Wybieram datę rozpoczęcia ubezpieczenia", async () => {
          await this.travelStartInsurance.click();})
      await allure.step("Klikam w drugi kalendarzyk", async () => {
          await this.travelEndInsurance.click();})
      await allure.step("Zaznaczam datę zakończenia ubezpieczenia", async () => {
          await this.travelReturnInsurance.click();})
      await allure.step("Zaznaczam zgodę na ubezpieczenie", async () => {
          await this.acceptInsurance.click();})
      await allure.step("Zaznaczam zgodę na signal idune", async () => {
          await this.acceptSiduna.click();})
    }

    async AddDenial()

    {
      await allure.step("Zaznaczam zgodę na denial", async () => {
          await this.denialQuestionYes.click();})
    }

    async AddFastTrack(arrivalTime:string, flightNumber:string)

    {
      await allure.step("Zaznaczam zgodę na fast track", async () => {
          await this.fastTrack.click();})
      await allure.step("Wpisuję godzinę wylotu", async () => {
          await this.arrivalTime.fill(arrivalTime);})
      await allure.step("Wpisuję numer lotu", async () => {
          await this.flightNumber.fill(flightNumber);})
    }

    async AddExpress()
  
    {
      await allure.step("Zaznaczam zgodę na ekspress processing", async () => {
          await this.expressQuestionYes.click();})
    }
    
}