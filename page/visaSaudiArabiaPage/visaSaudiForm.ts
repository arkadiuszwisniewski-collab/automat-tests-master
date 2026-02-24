import { Locator, Page } from "@playwright/test";
import {Day, Month, Year} from "../../data/calendar";
import * as allure from "allure-js-commons";
import path from 'path';

export class VisaSaudiForm {
    readonly page: Page;
    readonly emailAddress: Locator;
    readonly confirmEmail: Locator;
    readonly givenName: Locator;
    readonly surname: Locator;
    readonly bDay: Locator;
    readonly bMonth: Locator;
    readonly bYear: Locator;
    readonly countryOfBirth: Locator;
    readonly placeOfBirth: Locator;
    readonly passportNationality: Locator;
    readonly gccVisaYes: Locator;
    readonly gccVisaNo: Locator;
    readonly gccSaudiEmbassyCheckbox: Locator;
    readonly gender: Locator;
    readonly maritalStatus: Locator;
    readonly profession: Locator;
    readonly purposeOfVisit: Locator;
    readonly religion: Locator;
    readonly acceptAllTermsConditions: Locator;
    readonly next: Locator;
    readonly dateOfArrival: Locator;
    readonly dateOfDeparture: Locator;
    readonly portOfEntry: Locator;
    readonly passportNumber: Locator;
    readonly countryOfIssue: Locator;
    readonly passportIssueDay: Locator;
    readonly passportIssueMonth: Locator;
    readonly passportIssueYear: Locator;
    readonly passportExpireDay: Locator;
    readonly passportExpireMonth: Locator;
    readonly passportExpireYear: Locator;
    readonly houseNumber: Locator;
    readonly city: Locator;
    readonly country: Locator;
    readonly zipCode: Locator;
    readonly phoneNumber: Locator;
    readonly accomodation: Locator;
    readonly nameOfHotel: Locator;
    readonly insuranceQuestionNo: Locator;
    readonly insuranceQuestionYes:Locator;
    readonly dateInsurance:Locator;
    readonly travelInsurance: Locator;
    readonly travelEndInsurance: Locator;
    readonly acceptInsurance: Locator;
    readonly acceptSiduna: Locator;
    readonly fastTrack: Locator;
    readonly enablePriorityProcessing: Locator;
    readonly skipPriorityProcessing: Locator;
    readonly arrivalTime: Locator;
    readonly flightNumber: Locator;
    readonly lastCheckbox: Locator;
    readonly apply: Locator;
    readonly filePhoto: Locator;
    readonly userPassportScan: Locator;
    readonly gccResidenceVisa: Locator;
    readonly gccVisa: Locator;
    readonly gccVisaReverse: Locator;
    readonly gccLastCheckbox: Locator;
    readonly gccApply: Locator;
    readonly firstPhoto: Locator;
    readonly secondPhoto: Locator;
    readonly thirdPhoto: Locator;
    readonly lastPhoto: Locator;

    constructor(page: Page){
        this.page = page;
        this.emailAddress = page.locator('#form-field-contact-email');
        this.confirmEmail = page.locator('#form-field-contact-email-repeat');
        this.givenName = page.locator('#form-field-name')
        this.surname = page.locator('#form-field-surname');
        this.bDay = page.locator('#form-field-birth-day');
        this.bMonth = page.locator('#form-field-birth-month');
        this.bYear = page.locator('#form-field-birth-year');
        this.countryOfBirth = page.locator('#form-field-birth-country');
        this.placeOfBirth = page.locator('#form-field-birth-place');
        this.passportNationality = page.locator('#form-field-nationality');
        this.gccSaudiEmbassyCheckbox = page.locator('(//div[@class="radio-checked"])[1]');
        this.gccVisaYes = page.locator('(//div[@class="radio-checked"])[2]');
        this.gccVisaNo = page.locator('(//div[@class="radio-checked"])[3]');
        this.gender = page.locator('(//div[@class="radio-checked"])[8]')
        this.maritalStatus = page.locator('#form-field-nationality-type');
        this.profession = page.locator('#form-field-custom-profession');
        this.purposeOfVisit = page.locator('#form-field-purpose-of-visit');
        this.religion = page.locator('#form-field-religion');
        this.acceptAllTermsConditions = page.locator('(//div[@class="radio-checked"])[10]');
        this.next = page.getByRole('button', {name:"NEXT"})
        this.dateOfArrival = page.locator('#form-field-date-of-arrival');
        this.dateOfDeparture = page.locator('#form-field-date-of-departure');
        this.portOfEntry = page.locator('#form-field-port-of-arrival');
        this.countryOfIssue = page.locator('#form-field-passport-country');
        this.passportNumber = page.locator('#form-field-passport-number');
        this.passportIssueDay = page.locator('#form-field-passport-date-day');
        this.passportIssueMonth = page.locator('#form-field-passport-date-month');
        this.passportIssueYear = page.locator('#form-field-passport-date-year');
        this.passportExpireDay = page.locator('#form-field-passport-expire-day');
        this.passportExpireMonth = page.locator('#form-field-passport-expire-month');
        this.passportExpireYear = page.locator('#form-field-passport-expire-year');
        this.houseNumber = page.locator('#form-field-applicant-adress-street');
        this.zipCode = page.locator('#form-field-zip-code');
        this.city = page.locator('#form-field-applicant-adress-town')
        this.country = page.locator('#form-field-applicant-adress-country');
        this.phoneNumber = page.locator('#form-field-contact-phone');
        this.accomodation = page.locator('(//div[contains(@class,"radio-checked")])[14]')
        this.nameOfHotel = page.locator('#form-field-hotel')
        this.insuranceQuestionNo = page.locator('(//div[contains(@class,"radio-checked")])[17]')
        this.insuranceQuestionYes = page.locator('(//div[contains(@class,"radio-checked")])[16]')
        this.dateInsurance = page.locator('(//td[@data-handler="selectDay"])');
        this.travelInsurance = page.locator('#form-field-travel-insurance-start-date')
        this.travelEndInsurance = page.locator('#form-field-travel-insurance-end-date')
        this.acceptInsurance = page.locator('(//div[@class="radio-wrapper"])[18]')
        this.acceptSiduna = page.locator('(//div[@class="radio-checked"])[18]')
        this.fastTrack = page.locator('(//div[@class="radio-checked"])[19]');
        this.enablePriorityProcessing = page.locator("(//div[@class='radio-checked'])[21]");
        this.skipPriorityProcessing = page.locator("(//div[@class='radio-checked'])[22]");
        this.arrivalTime = page.locator('#form-field-flight-time');
        this.flightNumber = page.locator('#form-field-flight-number');
        this.lastCheckbox = page.locator('(//div[contains(@class,"radio-checked")])[23]');
        this.apply =  page.getByRole('button', {name:"apply"});
        this.filePhoto = page.locator('#form-field-file-photo');
        this.userPassportScan = page.locator('#form-field-user-passport-scan');
        this.gccVisa = page.locator('#form-field-gcc-visa');
        this.gccVisaReverse = page.locator('#form-field-gcc-visa-reverse');
        this.gccResidenceVisa = page.locator('#form-field-gcc-residence-visa');
        this.gccApply = page.locator('(//button[@id="submitform"])[2]');
        this.gccLastCheckbox = page.locator('(//div[@class="radio-checked"])[25]');
        this.firstPhoto = page.locator('#form-field-file-photo-control');
        this.secondPhoto = page.locator('#form-field-user-passport-scan-control');
        this.thirdPhoto = page.locator('#form-field-gcc-visa-control');
        this.lastPhoto = page.locator('#form-field-gcc-visa-reverse-control');
    }

        async FirstStep(emailAddress:string, confirmEmail:string, givenName:string,surname:string, bDay:number, bMonth:number, bYear:number,
             countryOfBirth:string, placeOfBirth:string, passportNationality:string, maritalStatus:string, profession:string, purposeOfVisit:string, religion:string)
        {
            const xMonths = Month(bMonth);
            const xDay = Day(bDay);
            const xYear = Year(bYear);
            await allure.step("Wpisuję adres email", async () => { 
                await this.emailAddress.fill(emailAddress);})
            await allure.step("Wpisuję powtórnie adres email", async () => { 
                await this.confirmEmail.fill(confirmEmail);})
            await allure.step("Wpisuję imię", async () => {    
                await this.givenName.fill(givenName);})
            await allure.step("Wpisuję nazwisko", async () => {     
                await this.surname.fill(surname);})
            await allure.step("Wybieram dzień urodzenia", async () => {
                await this.bDay.selectOption(String(xDay));})
            await allure.step("Wybieram miesiąc urodzenia", async () => {
                await this.bMonth.selectOption(String(xMonths));})
            await allure.step("Wybieram rok urodzenia", async () => {
                await this.bYear.selectOption(String(xYear));})
            await allure.step("Wybieram kraj urodzenia", async () => {
                await this.countryOfBirth.selectOption(countryOfBirth);})
            await allure.step("Wpisuję miasto urodzenia", async () => {
                await this.placeOfBirth.fill(placeOfBirth);})
            await allure.step("Wpisuję narodowosc jak na paszporcie", async () => {
                await this.passportNationality.selectOption(passportNationality);})
            await allure.step("Wybieram płeć", async () => {
                await this.gender.first().click();})
            await allure.step("Wybieram stan cywilny", async () => {
                await this.maritalStatus.selectOption(maritalStatus);})
            await allure.step("Wybieram zawód", async () => {    
                await this.profession.fill(profession);})
            await allure.step("Wpisuję powód podróży", async () => { 
                await this.purposeOfVisit.selectOption(purposeOfVisit);})
            await allure.step("Wybieram religię", async () => { 
                await this.religion.selectOption(religion);})
            await allure.step("Akceptuję termsy", async () => {    
                await this.acceptAllTermsConditions.click();})
            }

        async Next()
        {
            await allure.step("Przechodzę dalej", async () => {     
                await this.next.click();})
        }
    
        async SecondStep(portOfEntry:string, passportNumber:string, countryOfIssue:string, passportIssueDay:number, passportIssueMonth:number, passportIssueYear:number,
            passportExpireDay:number, passportExpireMonth:number, passportExpireYear:number, startArrival: number, endDeparture: number)
        {
            const issueMonth = Month(passportIssueMonth);
            const issueDay = Day(passportIssueDay);
            const issueYear = Year(passportIssueYear);
            const expiryDay = Day(passportExpireDay);
            const expiryMonth = Month(passportExpireMonth);
            const expiryYear = Year(passportExpireYear);
            await allure.step("Czekam aż się załaduje strona", async () => {
                await this.page.waitForLoadState('domcontentloaded');})
            await allure.step("Klikam w kalendarz", async () => {
                await this.dateOfArrival.click();})
            await allure.step("Wybieram datę wylotu", async () => {    
                await this.page.locator(`(//a[normalize-space()='${startArrival}'])[1]`).click();});
            await allure.step("Klikam w kalendarz", async () => {   
                await this.dateOfDeparture.click();})
            await allure.step("Wybieram datę przylotu", async () => {    
                await this.page.locator(`(//a[normalize-space()='${endDeparture}'])[1]`).click();});
            await allure.step("Wybieram port wjazdu", async () => {      
                await this.portOfEntry.selectOption(portOfEntry);})
            await allure.step("Wpisuję numer paszportu", async () => {     
                await this.passportNumber.fill(passportNumber);})
            await allure.step("Wybieram kraj wydania paszportu", async () => {     
                await this.countryOfIssue.selectOption(countryOfIssue);})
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
            await allure.step("Klikam dalej", async () => {    
                await this.next.click();})
        }

        async LastStep(houseNumber:string, zipCode:string, city:string, country:string, phoneNumber:string, nameOfHotel:string)
        {
            await allure.step("Wpisuję numer domu", async () => {
                await this.houseNumber.type(houseNumber, { delay: 50 });})
            await allure.step("Wpisuję kod pocztowy", async () => {  
                await this.zipCode.type(zipCode, { delay: 50 });})
            await allure.step("Wpisuję nazwę miasta", async () => {    
                await this.city.type(city, { delay: 50 });})
            await allure.step("Wybieram kraj", async () => {    
                await this.country.selectOption(country);})
            await allure.step("Wpisuję nr telefonu", async () => {    
                await this.phoneNumber.type(phoneNumber, { delay: 50 });})
            await allure.step("Wybieram jakie zameldowanie", async () => {    
                await this.accomodation.click();})
            await allure.step("Wpisuję nazwę hotelu", async () => {    
                await this.nameOfHotel.type(nameOfHotel, { delay: 50 });})
        }

        async RejectInsurance()
        {
            await allure.step("Klikam w ubezpieczenie", async () => {    
                await this.insuranceQuestionNo.click();})
        }

        async RejectExpressProcessing()
        {
            await allure.step("pomijam express processing", async () => {    
                await this.skipPriorityProcessing.click();})
        }

        async AcceptExpressProcessing()
        {
            await allure.step("zaznaczam express processing ", async () => {    
                await this.enablePriorityProcessing.click();})
        }
        async AddInsurance(startDate:number,endDate:number)
        {
            await allure.step("Zaznaczam ubezpieczenie", async () => {
                await this.insuranceQuestionYes.click();})
            await allure.step("Klikam w kalendarzyk", async () => {
                await this.travelInsurance.click();})
            await allure.step("Wybieram datę rozpoczęcia ubezpieczenia", async () => {
                await this.dateInsurance.nth(startDate).click();})
            await allure.step("Klikam w drugi kalendarzyk", async () => {
                await this.travelEndInsurance.click();})
            await allure.step("Zaznaczam datę zakończenia ubezpieczenia", async () => {
                await this.dateInsurance.nth(endDate).click();})
            await allure.step("Zaznaczam zgodę na ubezpieczenie", async () => {
                await this.acceptInsurance.click();})
            await allure.step("Zaznaczam zgodę na signal idune", async () => {
                await this.acceptSiduna.click();})
        }
        
        async Upload()
        {
            const filePathPNG = path.join(__dirname, '..', '..', 'data', 'upload', 'example.png');
            const filePathJPG = path.join(__dirname, '..', '..', 'data', 'upload', 'example.jpg');
            const filePathHEIC = path.join(__dirname, '..', '..', 'data', 'upload', 'example.heic');
            const filePathPDF = path.join(__dirname, '..', '..', 'data', 'upload', 'example.pdf');
            await allure.step("Wgrywam zdjęcie", async () => {
                await this.filePhoto.setInputFiles(filePathPNG);})     
            await allure.step("Czekam aż zdjęcie zostanie wgrane", async () => {
                await this.firstPhoto.waitFor();})    
            await allure.step("Wgrywam skan paszportu", async () => {
                await this.userPassportScan.setInputFiles(filePathJPG);})
            await allure.step("Czekam aż paszport zostanie wgrane", async () => {
                await this.secondPhoto.waitFor();})  
            await allure.step("Wgrywam gcc residence visa", async () => {
                await this.gccResidenceVisa.setInputFiles(filePathJPG);})
            await allure.step("Czekam aż gcc residence visa zostanie wgrane", async () => {
                await this.secondPhoto.waitFor();})  
            await allure.step("Wgrywam zdjęcie wizy gcc", async () => {
                await this.gccVisa.setInputFiles(filePathHEIC);})
            await allure.step("Czekam aż wiza gcc zostanie wgrane", async () => {
                await this.thirdPhoto.waitFor();})     
            await allure.step("Wgrywam zdjęcie tyłu wizy gcc", async () => {
                await this.gccVisaReverse.setInputFiles(filePathPDF);})
            await allure.step("Czekam aż zdjęcie tyłu wizy gcc zostanie wgrane", async () => {
                await this.lastPhoto.waitFor();})  
            await allure.step("Klikam w ostatni checkbox", async () => {
                await this.gccLastCheckbox.click();})
            await allure.step("Kończę wniosek", async () => {
                await this.gccApply.click();})
        }

        async AddGcc()
        {
            await allure.step("Zaznaczam GCC", async () => {
                await this.gccVisaYes.click();})
            await allure.step("Zaznaczam terms GCC ", async () => {
                await this.gccSaudiEmbassyCheckbox.click();})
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
        
        async AcceptTermsAndSend()
        {
            await allure.step("Zaznaczam ostatni checkbox", async () => { 
                await this.lastCheckbox.click();}) 
            await allure.step("Klikam zatwierdź", async () => {    
                await this.apply.click();}) 
                 
        }
    }