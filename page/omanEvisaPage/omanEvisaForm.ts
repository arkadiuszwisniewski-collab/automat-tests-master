import { Locator, Page } from "@playwright/test";
import {Day, Month, Year} from "../../data/calendar";
import * as allure from "allure-js-commons";
import path from 'path';

export class OmanEvisaForm {
    readonly page: Page;
    readonly givenName: Locator;
    readonly surname: Locator;
    readonly gender: Locator;
    readonly maritalStatus: Locator;
    readonly bDay: Locator;
    readonly bMonth: Locator;
    readonly bYear: Locator;
    readonly countryOfBirth: Locator;
    readonly placeOfBirth: Locator;
    readonly passportNationality: Locator;
    readonly motherName: Locator;
    readonly emailAddress: Locator;
    readonly confirmEmail: Locator;
    readonly typeOfVisa: Locator;
    readonly dateOfArrival: Locator;
    readonly startArrival: Locator;
    readonly portOfEntry: Locator;
    readonly acceptAllTermsConditions: Locator;
    readonly next: Locator;
    readonly passportNumber: Locator;
    readonly countryOfIssue: Locator;
    readonly passportIssueDay: Locator;
    readonly passportIssueMonth: Locator;
    readonly passportIssueYear: Locator;
    readonly passportExpireDay: Locator;
    readonly passportExpireMonth: Locator;
    readonly passportExpireYear: Locator;
    readonly city: Locator;
    readonly country: Locator;
    readonly streetAddress: Locator;
    readonly phoneNumber: Locator;
    readonly insuranceQuestionNo: Locator;
    readonly insuranceQuestionYes: Locator;
    readonly travelInsurance: Locator;
    readonly travelStartInsurance: Locator;
    readonly travelEndInsurance: Locator;
    readonly travelReturnInsurance: Locator;
    readonly acceptInsurance: Locator;
    readonly acceptSiduna: Locator;
    readonly fastTrack: Locator;
    readonly arrivalTime: Locator;
    readonly flightNumber: Locator;
    readonly denialQuestionNo: Locator;
    readonly denialQuestionYes: Locator;
    readonly apply: Locator;
    readonly gccYes: Locator;
    readonly gccResidence: Locator;
    readonly occupation: Locator
    readonly photograph: Locator;
    readonly userPassportScan: Locator;
    readonly hotelAccomodationDetails: Locator;
    readonly completeFlightTicket: Locator;
    readonly proofOfResidence: Locator;
    readonly firstPhoto: Locator;
    readonly secondPhoto: Locator;
    readonly thirdPhoto: Locator;
    readonly fourthPhoto: Locator;
    readonly lastPhoto: Locator;

    constructor(page: Page){
        this.page = page;
        this.givenName = page.locator('#form-field-name');
        this.surname = page.locator('#form-field-surname');
        this.gender = page.locator('(//div[@class="radio-checked"])[1]');
        this.maritalStatus = page.locator('#form-field-marital-status');
        this.bDay = page.locator('#form-field-birth-day');
        this.bMonth = page.locator('#form-field-birth-month');
        this.bYear = page.locator('#form-field-birth-year');
        this.countryOfBirth = page.locator('#form-field-birth-country');
        this.placeOfBirth = page.locator('#form-field-birth-place');
        this.passportNationality = page.locator('#form-field-nationality');
        this.motherName = page.locator('#form-field-mother-name');
        this.emailAddress = page.locator('#form-field-contact-email');
        this.confirmEmail = page.locator('#form-field-contact-email-repeat');
        this.typeOfVisa = page.locator('#form-field-type-of-visa');
        this.dateOfArrival = page.locator('#form-field-date-of-arrival');
        this.startArrival = page.locator("(//a[normalize-space()='31'])[1]");
        this.portOfEntry = page.locator('#form-field-port-of-arrival');
        this.acceptAllTermsConditions = page.locator('(//div[@class="radio-checked"])[9]');
        this.next = page.getByRole('button', {name:"NEXT"});
        this.countryOfIssue = page.locator('#form-field-passport-country');
        this.passportNumber = page.locator('#form-field-passport-number');
        this.passportIssueDay = page.locator('#form-field-passport-date-day');
        this.passportIssueMonth = page.locator('#form-field-passport-date-month');
        this.passportIssueYear = page.locator('#form-field-passport-date-year');
        this.passportExpireDay = page.locator('#form-field-passport-expire-day');
        this.passportExpireMonth = page.locator('#form-field-passport-expire-month');
        this.passportExpireYear = page.locator('#form-field-passport-expire-year');
        this.streetAddress = page.locator('#form-field-applicant-adress-street');
        this.city = page.locator('#form-field-applicant-adress-town');
        this.country = page.locator('#form-field-applicant-adress-country');
        this.phoneNumber = page.locator('#form-field-contact-phone');
        this.insuranceQuestionNo = page.locator('(//div[@class="radio-checked"])[13]');
        this.insuranceQuestionYes = page.locator('(//div[@class="radio-checked"])[12]');
        this.travelInsurance = page.locator('#form-field-travel-insurance-start-date')
        this.travelEndInsurance = page.locator('#form-field-travel-insurance-end-date')
        this.acceptInsurance =  page.locator('(//div[@class="radio-wrapper"])[14]');
        this.acceptSiduna = page.locator('(//div[@class="radio-checked"])[14]');
        this.fastTrack = page.locator('(//div[@class="radio-checked"])[15]');
        this.arrivalTime = page.locator('#form-field-flight-time');
        this.flightNumber = page.locator('#form-field-flight-number');
        this.denialQuestionYes = page.locator('(//div[@class="radio-checked"])[17]');
        this.denialQuestionNo = page.locator('(//div[@class="radio-checked"])[18]');
        this.apply = page.getByRole('button', {name:"apply"});
        this.gccYes = page.locator('(//div[@class="radio-checked"])[5]');
        this.gccResidence = page.locator('#form-field-resident-gcc-country-select');
        this.occupation = page.locator('#form-field-resident-gcc-country-occupation');
        this.photograph = page.locator('#form-field-user-photo');
        this.userPassportScan = page.locator('#form-field-user-passport-scan');
        this.hotelAccomodationDetails = page.locator('#form-field-hotel-accommodation-details');
        this.completeFlightTicket = page.locator('#form-field-complete-flight-ticket');
        this.proofOfResidence = page.locator('#form-field-proof-of-residence');
        this.firstPhoto = page.locator('#form-field-user-photo-control');
        this.secondPhoto = page.locator('#form-field-user-passport-scan-control');
        this.thirdPhoto = page.locator('#form-field-hotel-accommodation-details-control');
        this.fourthPhoto = page.locator('#form-field-complete-flight-ticket-control');
        this.lastPhoto = page.locator('#form-field-proof-of-residence-control');
    }

        async FirstStep(givenName:string, surname:string, maritalStatus:string, bDay:number, bMonth:number, bYear:number,
            countryOfBirth:string, passportNationality:string, motherName:string, placeOfBirth:string, emailAddress:string, portOfEntry:string, typeOfVisa:string)
        {
            const xMonths = Month(bMonth);
            const xDay = Day(bDay);
            const xYear = Year(bYear);
            await allure.step("Wybieram imię", async () => {
                await this.givenName.fill(givenName);})
             await allure.step("Wybieram nazwisko", async () => { 
                await this.surname.fill(surname);})
            await allure.step("Wybieram płeć", async () => {
                await this.gender.click();})
            await allure.step("Wybieram stan cywilny", async () => {    
                await this.maritalStatus.selectOption(maritalStatus);})
            await allure.step("Wybieram dzień urodzenia", async () => {    
                await this.bDay.selectOption(String(xDay));})
            await allure.step("Wybieram miesiąc urodzenia", async () => {
                await this.bMonth.selectOption(String(xMonths));})    
            await allure.step("Wybieram rok urodzenia", async () => {                          
                await this.bYear.selectOption(String(xYear));})
            await allure.step("Wybieram kraj urodzenia", async () => {
                await this.countryOfBirth.selectOption(countryOfBirth);})
            await allure.step("Wybieram kraj wydania paszportu", async () => {   
                 await this.passportNationality.selectOption(passportNationality);})
            await allure.step("Wpisuję imię i nazwisko matki", async () => {      
                await this.motherName.fill(motherName);})
            await allure.step("Wpisuję miasto urodzenia", async () => {          
                await this.placeOfBirth.fill(placeOfBirth);})
            await allure.step("Wpisuję adres email", async () => {     
                await this.emailAddress.fill(emailAddress);})
            await allure.step("Wpisuję powtórnie adres email", async () => {       
                await this.confirmEmail.fill(emailAddress);})
            await allure.step("Wybieram typ wizy", async () => {      
                await this.typeOfVisa.selectOption(typeOfVisa);})
            await allure.step("Wybieram port wjazdu", async () => {         
                await this.portOfEntry.selectOption(portOfEntry);})
            await allure.step("Klikam w kalendarz", async () => {  
                 await this.dateOfArrival.click();})
            await allure.step("Zaznaczam datę podróży", async () => {   
                await this.startArrival.click();})
            await allure.step("Zaznaczam termsy", async () => {      
                await this.acceptAllTermsConditions.click();})
        }

        async SecondStep(passportNumber:string, countryOfIssue:string, passportIssueDay:number, passportIssueMonth:number, passportIssueYear:number,
            passportExpireDay:number, passportExpireMonth:number, passportExpireYear:number)
        {
            const issueMonth = Month(passportIssueMonth);
            const issueDay = Day(passportIssueDay);
            const issueYear = Year(passportIssueYear);
            const expiryDay = Day(passportExpireDay);
            const expiryMonth = Month(passportExpireMonth);
            const expiryYear = Year(passportExpireYear);
            await allure.step("Klikam dalej", async () => {    
                await this.next.click();})
            await allure.step("Wpisuję passport number", async () => {    
                await this.passportNumber.fill(passportNumber);})
            await allure.step("Wybieram kraj wydania paszportu", async () => {     
                await this.countryOfIssue.selectOption(countryOfIssue);})
            await allure.step("Wybieram dzień wydania paszportu", async () => {  
                await this.passportIssueDay.selectOption(String(issueDay));})
            await allure.step("Wybieram miesiąc wydania paszportu", async () => {  
                await this.passportIssueMonth.selectOption(String(issueMonth));})
            await allure.step("Wybieram rok wydania paszportu", async () => {      
                await this.passportIssueYear.selectOption(String(issueYear));})
            await allure.step("Wybieram dzień ważności paszportu", async () => {      
                await this.passportExpireDay.selectOption(String(expiryDay));})
            await allure.step("Wybieram miesiąc ważności paszportu", async () => {      
                await this.passportExpireMonth.selectOption(String(expiryMonth));})
            await allure.step("Wybieram rok ważności paszportu", async () => {  
                await this.passportExpireYear.selectOption(String(expiryYear));})
            await allure.step("Klikam dalej", async () => {  
                await this.next.click();})
        }

        async ContactDetails(streetAddress:string, city:string, country:string, phoneNumber:string)
        {
            await allure.step("Wpisuję nazwę ulicy", async () => { 
                await this.streetAddress.fill(streetAddress);})
            await allure.step("Wpisuję nazwę miasta", async () => { 
                await this.city.fill(city);})
            await allure.step("Wybieram kraj", async () => {     
                await this.country.selectOption(country);})
             await allure.step("Wpisuję numer telefonu", async () => { 
                await this.phoneNumber.fill(phoneNumber);})
        }   
  
        
        async LastAdditionalQuestionsWithoutProducts()
        {

            await allure.step("Odrzucam ub", async () => { 
                await this.insuranceQuestionNo.click();})
            await allure.step("Odrzucam denial", async () => { 
                await this.denialQuestionNo.click();})
        }

        async AddInsurance(startDate:number,endDate:number)
        {
            await allure.step("Zaznaczam ubezpieczenie", async () => {
                await this.insuranceQuestionYes.click();})
            await allure.step("Klikam w kalendarzyk", async () => {
                await this.travelInsurance.click();})
            await allure.step("Wybieram datę rozpoczęcia ubezpieczenia", async () => {
                await this.page.locator(`(//a[normalize-space()='${startDate}'])`).first().click();})
            await allure.step("Klikam w drugi kalendarzyk", async () => {
                await this.travelEndInsurance.click();})
            await allure.step("Zaznaczam datę zakończenia ubezpieczenia", async () => {
                await this.page.locator(`(//a[normalize-space()='${endDate}'])`).first().click();})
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

        async Send()
        {
            await allure.step("Klikam zatwierdź", async () => { 
                await this.apply.isEnabled();
                await this.apply.click();
                // await this.page.waitForResponse(resp =>
                // resp.url().includes('/form-apply-eta/') && resp.status() === 200);

                
            })   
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

         async Upload()
        {
            const filePathPNG = path.join(__dirname, '..', '..', 'data', 'upload', 'example.png');
            const filePathJPG = path.join(__dirname, '..', '..', 'data', 'upload', 'example.jpg');
            const filePathHEIC = path.join(__dirname, '..', '..', 'data', 'upload', 'example.heic');
            const filePathPDF = path.join(__dirname, '..', '..', 'data', 'upload', 'example.pdf');
            await allure.step("Wgrywam zdjęcie", async () => {
                await this.photograph.setInputFiles(filePathPNG);})     
            await allure.step("Czekam aż pierwsze zdjęcie zostanie wgrane", async () => {
                await this.firstPhoto.waitFor();})    
            await allure.step("Wgrywam skan paszportu", async () => {
                await this.userPassportScan.setInputFiles(filePathJPG);})
            await allure.step("Czekam aż drugie zdjęcie zostanie wgrane", async () => {
                await this.secondPhoto.waitFor();})  
            await allure.step("Wgrywam zdjęcie wizy gcc", async () => {
                await this.hotelAccomodationDetails.setInputFiles(filePathHEIC);})
            await allure.step("Czekam aż trzecie zdjęcie zostanie wgrane", async () => {
                await this.thirdPhoto.waitFor();})
            await allure.step("Wgrywam zdjęcie wizy gcc", async () => {
                await this.completeFlightTicket.setInputFiles(filePathHEIC);})
            await allure.step("Czekam aż czwarte zdjęcie zostanie wgrane", async () => {
                await this.fourthPhoto.waitFor();})       
            await allure.step("Wgrywam zdjęcie tyłu wizy gcc", async () => {
                await this.proofOfResidence.setInputFiles(filePathPDF);})
            await allure.step("Czekam aż ostatnie zdjęcie zostanie wgrane", async () => {
                await this.lastPhoto.waitFor();})  
        }
    }