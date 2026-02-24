import { expect, Locator, Page } from "@playwright/test";
import {Day, Month, Year} from "../../data/calendar";
import * as allure from "allure-js-commons";

export class VisaToIndiaForm {
    readonly page: Page;
    readonly acceptPrivacy: Locator;
    readonly acceptPrivacyProd: Locator;
    readonly exitPrivacy: Locator;
    readonly purposeOfVisit: Locator;
    readonly businessDetails: Locator;
    readonly email: Locator;
    readonly repeatEmail: Locator;
    readonly birthDay: Locator;
    readonly birthMonth: Locator;
    readonly birthYear: Locator;
    readonly givenName: Locator;
    readonly surname: Locator;
    readonly countryTerritory: Locator;
    readonly birthCity: Locator;
    readonly nationality: Locator;
    readonly genderMale: Locator;
    readonly genderFemale: Locator;
    readonly genderTransgender: Locator;
    readonly allTerms: Locator;
    readonly onceTerms: Locator;
    readonly marketingTerms: Locator;
    readonly nextButton: Locator;
    readonly portOfArrival: Locator;
    readonly dateOfArrival: Locator;
    readonly religion: Locator;
    readonly visibleIdentificationMarksNO: Locator;
    readonly visibleIdentificationMarksYES: Locator;
    readonly educationalQualification: Locator;
    readonly nationalityByBirth: Locator;
    readonly passportNumber: Locator;
    readonly countryTerritoryOfIssue: Locator;
    readonly dateOfIssueDay: Locator;
    readonly dateOfIssueMonth: Locator;
    readonly dateOfIssueYear: Locator;
    readonly dateOfExpiryDay: Locator;
    readonly dateOfExpiryMonth: Locator;
    readonly dateOfExpiryYear: Locator;
    readonly anyOtherValidPassportYes: Locator;
    readonly anyOtherValidPassportNo: Locator;
    readonly passportIC: Locator;
    readonly passportCountryTerritory: Locator;
    readonly passportDayIssue: Locator;
    readonly passportMonthIssue: Locator;
    readonly passportYearIssue: Locator;
    readonly houseStreet: Locator;
    readonly villageTownCity: Locator;
    readonly countryApplicant: Locator;
    readonly provinceState: Locator;
    readonly zipCode: Locator;
    readonly phoneNumber: Locator;
    readonly fatherName: Locator;
    readonly fatherNationality: Locator;
    readonly fatherBirthCity: Locator;
    readonly fatherBirthCountry: Locator;
    readonly motherName: Locator;
    readonly motherNationality: Locator;
    readonly motherBirthCity: Locator;
    readonly motherBirthCountry: Locator;
    readonly maritalStatus: Locator;
    readonly maritalName: Locator;
    readonly maritalNationality: Locator;
    readonly maritalCityBirth: Locator;
    readonly maritalCountryBirth: Locator;
    readonly grandFatherGrandMotherPakistanNO: Locator;
    readonly grandFatherGrandMotherPakistanYES: Locator;
    readonly employmentInformation: Locator;
    readonly occuupationDetailsOF: Locator;
    readonly employerNameBusiness: Locator;
    readonly addressOccupation: Locator;
    readonly visitedSaarcNO: Locator;
    readonly visitedSaarcYES: Locator;
    readonly haveYouEverIndiaNO: Locator;
    readonly haveYouEverIndiaYes: Locator;
    readonly accomodationName: Locator;
    readonly accomodationAddress: Locator;
    readonly accomodationPhoneNumber: Locator;
    readonly contactName: Locator;
    readonly contactAdress: Locator;
    readonly contactPhoneNumber: Locator;
    readonly applicantsNameCompany: Locator;
    readonly applicantsAddressCompany: Locator;
    readonly applicantsPhoneNumberCompany: Locator;
    readonly websiteCompany: Locator;
    readonly typeOfBusinessProductCompany: Locator;
    readonly patientName: Locator;
    readonly patientVisaID: Locator;
    readonly patientApplicationID: Locator;
    readonly patientPassportNumber: Locator;
    readonly patientVisaIDNumber: Locator;
    readonly patientBirthDay: Locator;
    readonly patientBirthMonth: Locator;
    readonly patientBirthYear: Locator;
    readonly patientNationality: Locator;
    readonly addTravelInsuranceNO: Locator;
    readonly addTravelInsuranceYES: Locator;
    readonly startDateInsurance: Locator;
    readonly returnDateInsurance: Locator;
    readonly acceptInsurancePrice: Locator;
    readonly acceptInsuranceTerms: Locator;
    readonly addFastTrackNO: Locator;
    readonly addFastTrackYES: Locator;
    readonly addExpressProcessing: Locator;
    readonly skipExpressProcessing: Locator
    readonly arrivalTimeFastTrack: Locator;
    readonly flightNumberFastTrack: Locator;
    readonly addProtectedYES: Locator;
    readonly addProtectedNO: Locator;
    readonly applyButton: Locator;
    

    constructor (page: Page){
        this.page = page;
        this.acceptPrivacy = page.locator('#ppms_cm_agree-to-all');
        this.exitPrivacy = page.locator('#ppms_cm_open-popup');
        this.acceptPrivacyProd = page.locator('#ppms_cm_agree-to-all');
        this.purposeOfVisit = page.locator('#form-field-dov-purpose');
        this.businessDetails = page.locator("(//div[@class='radio-checked'])[1]");
        this.email = page.locator('#form-field-contact-email');
        this.repeatEmail = page.locator('#form-field-contact-email-repeat');
        this.birthDay = page.locator('#form-field-birth-day');
        this.birthMonth = page.locator('#form-field-birth-month');
        this.birthYear = page.locator('#form-field-birth-year');
        this.givenName = page.locator('#form-field-name');
        this.surname = page.locator('#form-field-surname');
        this.countryTerritory = page.locator('#form-field-birth-country');
        this.birthCity = page.locator('#form-field-birth-place');
        this.nationality = page.locator('#form-field-nationality');
        this.genderMale = page.locator("(//div[@class='radio-checked'])[13]");
        this.genderFemale = page.locator("(//div[@class='radio-checked'])[14]");
        this.genderTransgender = page.locator("(//div[@class='radio-checked'])[15]");
        this.allTerms = page.locator("(//div[@class='radio-checked'])[16]");
        this.onceTerms = page.locator("(//div[@class='radio-checked'])[17]");
        this.marketingTerms = page.locator("(//div[@class='radio-checked'])[18]");
        this.nextButton = page.locator("(//button[@class='submit-btn btn-cta step-btn'])[1]");
        this.portOfArrival = page.locator('#form-field-port-of-arrival');
        this.dateOfArrival = page.locator('#form-field-date-of-arrival');
        this.religion = page.locator('#form-field-religion');
        this.visibleIdentificationMarksNO = page.locator("(//div[contains(@class,'radio-checked')])[20]");
        this.visibleIdentificationMarksYES = page.locator("(//div[contains(@class,'radio-checked')])[19]");
        this.educationalQualification = page.locator('#form-field-educational-qualification');
        this.nationalityByBirth = page.locator('#form-field-nationality-type');
        this.passportNumber = page.locator('#form-field-passport-number');
        this.countryTerritoryOfIssue = page.locator('#form-field-passport-country');
        this.dateOfIssueDay = page.locator('#form-field-passport-date-day');
        this.dateOfIssueMonth = page.locator('#form-field-passport-date-month');
        this.dateOfIssueYear = page.locator('#form-field-passport-date-year');
        this.dateOfExpiryDay = page.locator('#form-field-passport-expire-day');
        this.dateOfExpiryMonth = page.locator('#form-field-passport-expire-month');
        this.dateOfExpiryYear = page.locator('#form-field-passport-expire-year');
        this.anyOtherValidPassportYes = page.locator("(//div[contains(@class,'radio-checked')])[22]");
        this.anyOtherValidPassportNo = page.locator("(//div[contains(@class,'radio-checked')])[23]");
        this.passportIC = page.locator('#form-field-additional-passport-number');
        this.passportCountryTerritory = page.locator('#form-field-passport-country');
        this.passportDayIssue = page.locator('#form-field-additional-passport-date-day');
        this.passportMonthIssue = page.locator('#form-field-additional-passport-date-month');
        this.passportYearIssue = page.locator('form-field-additional-passport-date-year');
        this.houseStreet = page.locator('#form-field-applicant-adress-street');
        this.villageTownCity = page.locator('#form-field-applicant-adress-town');
        this.countryApplicant = page.locator('#form-field-applicant-adress-country');
        this.provinceState = page.locator('#form-field-applicant-adress-province');
        this.zipCode = page.locator('#form-field-applicant-adress-zip-code');
        this.phoneNumber = page.locator('#form-field-contact-phone');
        this.fatherName = page.locator('#form-field-father-name');
        this.fatherNationality = page.locator('#form-field-father-nationality');
        this.fatherBirthCity = page.locator('#form-field-father-place-of-birth');
        this.fatherBirthCountry = page.locator('#form-field-father-country-of-birth');
        this.motherName = page.locator('#form-field-mother-name');
        this.motherNationality = page.locator('#form-field-mother-nationality');
        this.motherBirthCity = page.locator('#form-field-mother-place-of-birth');
        this.motherBirthCountry = page.locator('#form-field-mother-country-of-birth');
        this.maritalStatus = page.locator('#form-field-applicant-marital-status');
        this.maritalName = page.locator('#form-field-spouse-name');
        this.maritalNationality = page.locator('#form-field-spouse-nationality');
        this.maritalCityBirth = page.locator('#form-field-spouse-place-of-birth');
        this.maritalCountryBirth = page.locator('#form-field-spouse-country-of-birth');
        this.grandFatherGrandMotherPakistanNO = page.locator("(//div[contains(@class,'radio-checked')])[25]");
        this.grandFatherGrandMotherPakistanYES = page.locator("(//div[contains(@class,'radio-checked')])[24]");
        this.employmentInformation = page.locator('#form-field-employment-information');
        this.occuupationDetailsOF = page.locator('#form-field-student-occupation-details-of');
        this.employerNameBusiness = page.locator('#form-field-student-employer-name');
        this.addressOccupation = page.locator('#form-field-student-address');
        this.visitedSaarcNO = page.locator("(//div[contains(@class,'radio-checked')])[27]");
        this.visitedSaarcYES = page.locator("(//div[contains(@class,'radio-checked')])[26]");
        this.haveYouEverIndiaNO = page.locator("(//div[contains(@class,'radio-checked')])[29]");
        this.haveYouEverIndiaYes = page.locator("(//div[contains(@class,'radio-checked')])[28]");
        this.accomodationName = page.locator('#form-field-hotel-name');
        this.accomodationAddress = page.locator('#form-field-hotel-address');
        this.accomodationPhoneNumber = page.locator('#form-field-hotel-phone');
        this.contactName = page.locator('#form-field-contact-person-name');
        this.contactAdress = page.locator('#form-field-contact-person-address');
        this.contactPhoneNumber = page.locator('#form-field-contact-person-phone');
        this.applicantsNameCompany = page.locator('#form-field-business-company-name');
        this.applicantsAddressCompany = page.locator('#form-field-business-company-address');
        this.applicantsPhoneNumberCompany = page.locator('#form-field-business-company-phone');
        this.websiteCompany = page.locator('#form-field-business-company-website');
        this.typeOfBusinessProductCompany = page.locator('#form-field-business-company-type');
        this.patientName = page.locator('#form-field-patient-name');
        this.patientVisaID = page.locator("(//div[contains(@class,'radio-checked')])[29]");
        this.patientApplicationID = page.locator("(//div[contains(@class,'radio-checked')])[30]");
        this.patientPassportNumber = page.locator('#form-field-patient-passport-number');
        this.patientVisaIDNumber = page.locator('#form-field-patient-visa-id');
        this.patientBirthDay = page.locator('#form-field-patient-birth-day');
        this.patientBirthMonth = page.locator('#form-field-patient-birth-month');
        this.patientBirthYear = page.locator('#form-field-patient-birth-year');
        this.patientNationality = page.locator('#form-field-patient-nationality');
        this.addTravelInsuranceNO = page.locator("(//div[@class='radio-checked'])[33]");
        this.addTravelInsuranceYES = page.locator("(//div[@class='radio-checked'])[32]");
        this.startDateInsurance = page.locator("#form-field-travel-insurance-start-date");
        this.returnDateInsurance = page.locator("#form-field-travel-insurance-end-date");
        this.acceptInsurancePrice = page.locator("(//div[@class='radio-wrapper'])[34]");
        this.acceptInsuranceTerms = page.locator("(//div[@class='radio-checked'])[34]");
        this.addFastTrackNO = page.locator("(//div[@class='radio-checked'])[36]");
        this.addFastTrackYES = page.locator("(//div[@class='radio-checked'])[35]");
        this.arrivalTimeFastTrack = page.locator("#form-field-flight-time");
        this.flightNumberFastTrack = page.locator("#form-field-flight-number");
        this.addProtectedYES = page.locator("(//div[contains(@class,'radio-checked')])[37]");
        this.addProtectedNO = page.locator("(//div[@class='radio-checked'])[38]");
        this.addExpressProcessing = page.locator("(//div[@class='radio-checked'])[39]");
        this.skipExpressProcessing = page.locator("(//div[@class='radio-checked'])[40]");
        this.applyButton = page.locator('#submitform');

    }

    async PolicyHome(){
        const env = process.env.ENV
            await allure.step("Akceptuję polityke prywatności", async () => {
                if(env === 'prod'){
                await this.acceptPrivacyProd.click();}
            })
    };

    async Policy(){
        const env = process.env.ENV
            await allure.step("Akceptuję polityke prywatności", async () => {
                if(env === 'tst'){
                await this.acceptPrivacy.click();}
            })
    };
    

    async FirstPage(nationality: string, visaType: string, email: string, repeatEmail: string, bDay:number, bMonth: number, bYear: number, name: string, surname: string, country: string, bcity:string){
        
        const xMonths = Month(bMonth);
        const xDay = Day(bDay);
        const xYear = Year(bYear);
        
        await allure.step("Wybieram narodowość", async () => { 
            await this.nationality.selectOption(nationality);})
        await allure.step("Wybieram typ wizy", async () => {
            await this.purposeOfVisit.selectOption(visaType);})
        await allure.step("Wybieram dane firmy", async () => {
            await this.businessDetails.click();})
        await allure.step("Wpisuję email", async () => {    
            await this.email.fill(email);})
        await allure.step("Wpisuję powtórzony email", async () => {  
            await this.repeatEmail.fill(repeatEmail);})
        await allure.step("Wpisuję dzień urodzenia", async () => {  
            await this.birthDay.selectOption(String(xDay));})
        await allure.step("Wpisuję miesiąc urodzenia", async () => {  
            await this.birthMonth.selectOption(String(xMonths));})
        await allure.step("Wpisuję rok urodzenia", async () => {  
            await this.birthYear.selectOption(String(xYear));})
        await allure.step("Wpisuję imię", async () => {  
             await this.givenName.fill(name);})
        await allure.step("Wpisuję nazwisko", async () => {  
            await this.surname.fill(surname);})
        await allure.step("Wybieram kraj urodzenia", async () => { 
            await this.countryTerritory.selectOption(country);})
        await allure.step("Wybieram miasto urodzenia", async () => { 
            await this.birthCity.fill(bcity);})
        await allure.step("Wybieram płeć", async () => { 
            await this.genderMale.click();})
        await allure.step("Akceptuje zgody", async () => { 
            await this.allTerms.click();})
        await allure.step("Klikam przycisk 'Next'", async () => { 
            await this.nextButton.click();})
    }

    async BasicInfo(port:string, datearrival: number, religions: string, qualifications:string){
        await allure.step("Wybieram port przyjazdu", async () => {
            await this.portOfArrival.isEditable();
            await this.portOfArrival.selectOption(port);})
        await allure.step("Wybieram date przyjazdu", async () => {
            await this.dateOfArrival.click();})
            await this.page.locator(`(//a[normalize-space()='${datearrival}'])[1]`).click();
        await allure.step("Wybieram religie", async () => {
            await this.religion.selectOption(religions);})
        await allure.step("Odpowiadam na pytanie czy posiadasz znaki identyfikacyjne?", async () => {
            await this.visibleIdentificationMarksNO.click();})
        await allure.step("Wybieram wykształcenie", async () => {
            await this.educationalQualification.selectOption(qualifications);})
        await allure.step("Odpowiadam na pytanie czy nabyłeś obywatelstwo przez urodzenie czy naturalizacje?", async () => {
            await this.nationalityByBirth.selectOption("by-birth");})
    }

    async PassportDetails(passportnum: string, country: string, passportIssueDay:number, passportIssueMonth: number, passportIssueYear: number, passportExpireDay: number, passportExpireMonth: number, passportExpireYear:number){

        const issueMonth = Month(passportIssueMonth);
        const issueDay = Day(passportIssueDay);
        const issueYear = Year(passportIssueYear);
        const expiryDay = Day(passportExpireDay);
        const expiryMonth = Month(passportExpireMonth);
        const expiryYear = Year(passportExpireYear);
    
        await allure.step("Wpisuję numer paszportu", async () => {
            await this.passportNumber.fill(passportnum);})
        await allure.step("Wybieram kraj wydania paszportu", async () => {
            await this.passportCountryTerritory.selectOption(country);})
        await allure.step("Wybieram dzień wydania paszportu", async () => {
            await this.dateOfIssueDay.selectOption(String(issueDay));})
        await allure.step("Wybieram miesiąc wydania paszportu", async () => {
            await this.dateOfIssueMonth.selectOption(String(issueMonth));})
        await allure.step("Wybieram rok wydania paszportu", async () => {
            await this.dateOfIssueYear.selectOption(String(issueYear));})
        await allure.step("Wybieram dzień wygaśnięcia paszportu", async () => {
            await this.dateOfExpiryDay.selectOption(String(expiryDay));})
        await allure.step("Wybieram miesiąc wygaśnięcia paszportu", async () => {
            await this.dateOfExpiryMonth.selectOption(String(expiryMonth));})
        await allure.step("Wybieram rok wygaśnięcia paszportu", async () => {
            await this.dateOfExpiryYear.selectOption(String(expiryYear));})
        await allure.step("Odpowiadam na pytanie czy posiadasz inny wazny paszport?", async () => {
            await this.anyOtherValidPassportNo.click();});
    }

    async ApplicantsAddressDetails(street: string, town: string, country: string, province:string, zip:string, phonenum:string){
        await allure.step("Wpisuję numer domu", async () => {
            await this.houseStreet.fill(street);})
        await allure.step("Wpisuję wieś/miasto", async () => {
            await this.villageTownCity.fill(town);})
        await allure.step("Wybieram kraj zamieszkania", async () => {
            await this.countryApplicant.selectOption(country);})
        await allure.step("Wpisuję prowincję", async () => {
            await this.provinceState.fill(province);})
        await allure.step("Wpisuję kod pocztowy", async () => {
            await this.zipCode.fill(zip);})
        await allure.step("Wpisuję numer telefonu", async () => {
            await this.phoneNumber.fill(phonenum);});
    }

    async FatherAndMotherDetails(fatherName: string, fatherNationality: string, fatherCity: string, fatherCountry:string, motherName: string,motherNationality: string, motherCity:string, motherCountry:string){
        await allure.step("Wpisuję imię Ojca", async () => {
            await this.fatherName.fill(fatherName);})
        await allure.step("Wybieram narodowość Ojca", async () => {
            await this.fatherNationality.selectOption(fatherNationality);})
        await allure.step("Wpisuję miasto urodzenia Ojca", async () => {
            await this.fatherBirthCity.fill(fatherCity);})
        await allure.step("Wybieram kraj urodzenia Ojca", async () => {
            await this.fatherBirthCountry.selectOption(fatherCountry);})
        await allure.step("Wpisuję imię Matki", async () => {
            await this.motherName.fill(motherName);})
        await allure.step("Wybieram narodowość Matki", async () => {
            await this.motherNationality.selectOption(motherNationality);})
        await allure.step("Wpisuję miasto urodzenia Matki", async () => {
            await this.motherBirthCity.fill(motherCity);})
        await allure.step("Wybieram kraj urodzenia Matki", async () => {
            await this.motherBirthCountry.selectOption(motherCountry);});
    }

    async MaritalStatusAndOccupation(martial: string, nameMarital: string, nationalityMarital: string, cityBirthMarital: string, countryBirthMarital: string, employmentIn: string,occupation: string, employerName: string, addressOccup: string){
        await allure.step("Wybieram dane stanu cywilnego", async () => {
            await this.maritalStatus.selectOption(martial);})
        await allure.step("Wpisuję imię małzonka", async () => {
            await this.maritalName.fill(nameMarital);})
        await allure.step("Wybieram narodowość małzonka", async () => {
            await this.maritalNationality.selectOption(nationalityMarital);})
        await allure.step("Wpisuje miasto urodzenia małzonka", async () => {
            await this.maritalCityBirth.fill(cityBirthMarital);})
        await allure.step("Wybieram kraj urodzenia małzonka", async () => {
            await this.maritalCountryBirth.selectOption(countryBirthMarital);})
        await allure.step("Odpowiadam na pytanie czy twój dziadek/babcia pochodzą z pakistanu?", async () => {
            await this.grandFatherGrandMotherPakistanNO.click();})
         await allure.step("Wybieram dane o zatrudnieniu", async () => {
           await this.employmentInformation.selectOption(employmentIn);})
        await allure.step("Wybieram szczegóły zawodu", async () => {
             await this.occuupationDetailsOF.selectOption(occupation);})
        await allure.step("Wpisuję nazwe pracodawcy", async () => {
            await this.employerNameBusiness.fill(employerName);})
        await allure.step("Wpisuję dane adresowe", async () => {   
            await this. addressOccupation.fill(addressOccup);})
        await allure.step("Odpowiadam na pytanie czy odwiedziłeś kraje SAARC?", async () => {
            await this.visitedSaarcNO.click();})
        await allure.step("Odpowiadam na pytanie czy kiedykolwiek byłeś/aś w Indiach?", async () => {
            await this.haveYouEverIndiaNO.click();})
    }


    async AccomodationsAndDetailsContact(name: string, address: string, phonenumber: string, contactname: string, contaddress: string, contphone: string){
        await allure.step("Wpisuję imię dla zakwaterowania", async () => {
            await this.accomodationName.fill(name);})
        await allure.step("Wpisuję adres dla zakwaterowania", async () => {
            await this.accomodationAddress.fill(address);})
        await allure.step("Wpisuję numer telefonu dla zakwaterowania", async () => {
            await this.accomodationPhoneNumber.fill(phonenumber);})
        await allure.step("Wpisuję imię osoby do kontaktu", async () => {
            await this.contactName.fill(contactname);})
        await allure.step("Wpisuję adres osoby do kontaktu", async () => {
            await this.contactAdress.fill(contaddress);})
        await allure.step("Wpisuję numer telefonu osoby do kontaktu", async () => {
            await this.contactPhoneNumber.fill(contphone);});
    }

    async HomelandCompanyData(nameCompany: string, addressCompany: string, phoneNumberCompany: string, webCompany: string, productCompany: string){
        await allure.step("Wpisuję nazwe firmy", async () => {
            await this.applicantsNameCompany.fill(nameCompany);})
        await allure.step("Wpisuję adres firmy", async () => {
            await this.applicantsAddressCompany.fill(addressCompany);})
        await allure.step("Wpisuję numer telefonu firmy", async () => {
            await this.applicantsPhoneNumberCompany.fill(phoneNumberCompany);})
        await allure.step("Wpisuję nazwe strony internetowej firmy", async () => {
            await this.websiteCompany.fill(webCompany);})
        await allure.step("Wpisuję rodzaj działalności firmy", async () => {
            await this.typeOfBusinessProductCompany.fill(productCompany);})
    }


    async DenialProducts(){
        await allure.step("Zaznaczam odpowiedź 'no' na pytanie czy chcesz dodać ubezpieczenie", async () => {
            await this.addTravelInsuranceNO.click();})
        await allure.step("Zaznaczam odpowiedź 'no' na pytanie czy chcesz dodać fast tracka ", async () => {
            await this.addFastTrackNO.click();})
        await allure.step("Zaznaczam odpowiedź 'no' na pytanie czy chcesz chronić swój wniosek", async () => {   
            await this.addProtectedNO.click();});
        await allure.step("Zaznaczam odpowiedź 'no' na pytanie czy chcesz prioeytetowe przetwarzanie", async () => {   
            await this.skipExpressProcessing.click();});
    }

    async AcceptInsurance(startDate: number, endDate: number){
        await allure.step("Zaznaczam odpowiedź 'yes' na pytanie czy chcesz dodać ubezpieczenie", async () => {
            await this.addTravelInsuranceYES.click();})
         await allure.step("Wybieram date rozpoczącia ubezpieczenia", async () => {
            await this.startDateInsurance.click();
            await this.page.locator(`(//a[normalize-space()='${startDate}'])[1]`).click();})
        await allure.step("Wybieram date zakończenia ubezpieczenia", async () => {
            await this.returnDateInsurance.click();
            await this.page.locator(`(//a[normalize-space()='${endDate}'])[1]`).click();})
        await allure.step("Akcpetuję warunku ubezpieczenia", async () => {
            await this.acceptInsurancePrice.isEditable();
            await this.acceptInsurancePrice.click();})
        await allure.step("Akcpetuję termsy ubezpieczenia", async () => {
            await this.acceptInsuranceTerms.click();}) 
    }

    async AcceptFastTrack(arrivalTime: string, flightNumber: string){
        await allure.step("Zaznaczam odpowiedź 'yes' na pytanie czy chcesz dodać fast tracka ", async () => {
            await this.addFastTrackYES.click();})
        await allure.step("Wybieram godzinę dla FastTracka", async () => {
            await this.arrivalTimeFastTrack.fill(arrivalTime);})  
        await allure.step("Wpisuję numer lotu dla FastTracka", async () => {
            await this.flightNumberFastTrack.fill(flightNumber);})
    }

    async AcceptDenialProtection(){
        await allure.step("Zaznaczam odpowiedź 'yes' na pytanie czy chcesz chronić swój wniosek", async () => {   
            await this.addProtectedYES.click();});
    }

        async AcceptExpressProcessing(){
        await allure.step("Zaznaczam odpowiedź 'yes' na pytanie czy chcesz priorytetowe przetwarzanie", async () => {   
            await this.addExpressProcessing.click();});
    }

    async Submit(){
        await allure.step("Zatwierdzam wniosek", async () => {
            await this.applyButton.click();});
    }
}

