import { expect, Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import {Day, Month, Year} from "../../data/calendar";
export class VietnamSattelite
{
    
    readonly page: Page;
    readonly applyButton: Locator;
    readonly givenName: Locator;
    readonly surname: Locator;
    readonly birthCountry: Locator;
    readonly nationality: Locator;
    readonly birthDay: Locator;
    readonly birthMonth: Locator;
    readonly birthYear: Locator;
    readonly religion: Locator;
    readonly houseAddress: Locator;
    readonly cityAddress: Locator;
    readonly countryAddress: Locator;
    readonly provinceAddress: Locator;
    readonly zipCodeAddress: Locator;
    readonly phoneNumber: Locator;
    readonly emailAddress: Locator;
    readonly emailAddressRepeat: Locator;
    readonly gender: Locator;
    readonly terms: Locator;
    readonly step1Finisher: Locator;
    readonly purposeOfVisit: Locator;
    readonly visaType: Locator;
    readonly portOfEntry: Locator;
    readonly travelStartDate: Locator;
    readonly travelDate: Locator;
    readonly lengthOfStay: Locator;
    readonly portOfExit: Locator;
    readonly address: Locator;
    readonly provinceCity: Locator;
    readonly district: Locator;
    readonly wardCommune: Locator;
    readonly accommodation: Locator;
    readonly accomodationNumber: Locator;
    readonly relatives: Locator;
    readonly arrest: Locator;
    readonly previousVisit: Locator;
    readonly passportNumber: Locator;
    readonly passportCountry: Locator;
    readonly passportDateDay: Locator;
    readonly passportDateMonth: Locator;
    readonly passportDateYear: Locator;
    readonly passportExpireDay: Locator;
    readonly passportExpireMonth: Locator;
    readonly passportExpireYear: Locator;
    readonly currentResidentialAddress: Locator;
    readonly emergencyFullName: Locator;
    readonly emergencyPhoneNumber: Locator;
    readonly emergencyRelationship: Locator;
    readonly otherPassportCheckbox: Locator;
    readonly multipleNationalitiesCheckbox: Locator;
    readonly otherValidPassportCheckbox: Locator;
    readonly travelInsuranceCheckbox: Locator;
    readonly travelInsuranceCheckboxYes: Locator;
    readonly startInsuranceDate: Locator;
    readonly endInsuranceDate: Locator;
    readonly acceptTermsPrice: Locator;
    readonly termsInsurance: Locator;
    readonly denialProtectionCheckbox: Locator;
    readonly denialProtectionCheckboxYes: Locator;
    readonly fastTrackCheckbox: Locator;
    readonly fastTrackYes: Locator;
    readonly fastTrackNo: Locator;
    readonly fastTrackFlightTime: Locator;
    readonly fastTrackFlightNumber: Locator;
    readonly step2Finisher: Locator;
    readonly spChecker: Locator;
    readonly vaildIdentitiyCardChecker: Locator;
    readonly vaildIdentitiyCardYes: Locator;
    readonly yourIdCard: Locator;
    readonly doYouHoldInsuracneCard: Locator;
    readonly doYouHoldInsuracneCardYes: Locator;
    readonly doYouHoldInsuracneCardNo: Locator;
    readonly insuranceChecker: Locator;
    readonly nameOfInsuracneProvider: Locator;
    readonly accomodationVietnamChecker: Locator;
    readonly accomodationVietnamContactNumberChecker: Locator;
    readonly occupationDetailsChecker: Locator;
    readonly employmentStatus: Locator;
    readonly jobPositionsChecker: Locator;
    readonly nameOfComapnyChecker: Locator;
    readonly adressOfCompanychecker: Locator;
    readonly contactTelephonChecker: Locator;
    readonly courseOfStudy: Locator;
    readonly nameOfTheSchool: Locator;
    readonly addressOfTheSchool: Locator;
    readonly nameAgencyOrganization: Locator;
    readonly contactNumberAgencyOrgaznizaton:Locator;
    readonly addressAgencyOrganization: Locator;
    readonly purposeOfContactsAgencyOrganization:Locator;
    readonly expressProcessingNo: Locator;
    readonly expressProcessingYes: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.givenName = page.locator("#form-field-name");
        this.surname = page.locator("#form-field-surname");
        this.nationality = page.locator('#form-field-nationality');
        this.birthCountry = page.locator('#form-field-birth-country');
        this.birthDay = page.locator('#form-field-birth-day');
        this.birthMonth = page.locator('#form-field-birth-month');
        this.birthYear = page.locator('#form-field-birth-year');
        this.religion = page.locator("#form-field-religion");
        this.houseAddress = page.locator("#form-field-applicant-adress-street");
        this.cityAddress = page.locator("#form-field-applicant-adress-town");
        this.countryAddress = page.locator("#form-field-applicant-adress-country");
        this.provinceAddress = page.locator("#form-field-applicant-adress-province");
        this.zipCodeAddress = page.locator("#form-field-applicant-adress-zip-code");
        this.phoneNumber = page.locator("#form-field-contact-phone");
        this.emailAddress = page.locator("#form-field-contact-email");
        this.emailAddressRepeat = page.locator("#form-field-contact-email-repeat");
        this.gender = page.locator("(//div[@class='radio-checked'])[2]");
        this.terms = page.locator("(//div[@class='radio-checked'])[4]");
        this.step1Finisher = page.locator("(//button[@id='next-button'])[1]");
        this.purposeOfVisit = page.locator('#form-field-dov-purpose');
        this.visaType = page.locator('#form-field-type-of-visa');
        this.portOfEntry = page.locator("#form-field-port-of-arrival");
        this.travelStartDate = page.locator("#form-field-flight-date"); 
        this.lengthOfStay = page.locator("#form-field-length-of-stay");
        this.portOfExit = page.locator("#form-field-port-of-exit");
        this.address = page.locator("#form-field-accommodation-address");
        this.provinceCity = page.locator("#form-field-accommodation-province");
        this.district = page.locator("#form-field-accommodation-district");
        this.wardCommune = page.locator("#form-field-accommodation-ward-commune");
        this.accommodation = page.locator("#form-field-accommodation-hotel-name");
        this.accomodationNumber = page.locator("#form-field-accommodation-contact-phone-number")
        this.relatives = page.locator("(//div[@class='radio-checked'])[8]");
        this.arrest = page.locator("(//div[@class='radio-checked'])[10]");
        this.previousVisit = page.locator("(//div[@class='radio-checked'])[12]");
        this.passportNumber = page.locator("#form-field-passport-number");
        this.passportCountry = page.locator('#form-field-passport-country');
        this.passportDateDay = page.locator('#form-field-passport-date-day');
        this.passportDateMonth = page.locator('#form-field-passport-date-month');
        this.passportDateYear = page.locator('#form-field-passport-date-year');
        this.passportExpireDay = page.locator('#form-field-passport-expire-day');
        this.passportExpireMonth = page.locator('#form-field-passport-expire-month');
        this.passportExpireYear = page.locator('#form-field-passport-expire-year');
        this.currentResidentialAddress = page.locator("#form-field-emergency-contact-address");
        this.emergencyFullName = page.locator("#form-field-emergency-contact-name");
        this.emergencyPhoneNumber = page.locator("#form-field-emergency-contact-phone");
        this.emergencyRelationship = page.locator("#form-field-emergency-contact-relationship");
        this.otherPassportCheckbox = page.locator("(//div[@class='radio-checked'])[15]");
        this.multipleNationalitiesCheckbox = page.locator("(//div[@class='radio-checked'])[17]");
        this.otherValidPassportCheckbox = page.locator("(//div[@class='radio-checked'])[19]");
        this.travelInsuranceCheckbox = page.locator("(//div[contains(@class,'radio-checked')])[25]");
        this.travelInsuranceCheckboxYes = page.locator("(//div[contains(@class,'radio-checked')])[24]");
        this.startInsuranceDate = page.locator("#form-field-travel-insurance-start-date");
        this.endInsuranceDate = page.locator("#form-field-travel-insurance-end-date");
        this.acceptTermsPrice = page.locator("(//div[@class='radio-wrapper'])[26]");
        this.termsInsurance = page.locator("(//div[contains(@class,'radio-checked')])[26]");
        this.fastTrackCheckbox = page.locator("(//div[@class='radio-checked'])[24]");
        this.denialProtectionCheckbox = page.locator("(//div[contains(@class,'radio-checked')])[30]");
        this.denialProtectionCheckboxYes = page.locator("(//div[contains(@class,'radio-checked')])[29]");
        this.fastTrackYes = page.locator("(//div[@class='radio-checked'])[27]");
        this.fastTrackNo = page.locator("(//div[@class='radio-checked'])[28]");
        this.fastTrackFlightTime = page.locator("#form-field-flight-time");
        this.fastTrackFlightNumber = page.locator("#form-field-flight-number");
        this.step2Finisher = page.locator("(//button[@id='submitform'])[1]");
        this.spChecker = page.getByText('Connection Secure & Encrypted');
        this.expressProcessingNo = page.locator("(//div[@class='radio-checked'])[32]");
        this.expressProcessingYes = page.locator("(//div[@class='radio-checked'])[31]");
        //checkery
        this.vaildIdentitiyCardChecker = page.locator("//div[contains(@class,'do-you-have-valid-identity-card-container')]");
        this.vaildIdentitiyCardYes = page.locator("(//div[contains(@class,'radio-checked')])[20]");
        this.yourIdCard = page.locator("(//label[@for='form-field-valid-identity-card-number'])[1]");
        this.doYouHoldInsuracneCard = page.locator("//div[@class='form-row top-group-spacer do-you-hold-travel-insurance-container']");
        this.doYouHoldInsuracneCardYes = page.locator("(//div[@class='radio-checked'])[22]");
        this.doYouHoldInsuracneCardNo = page.locator("(//div[@class='radio-checked'])[23]");
        this.insuranceChecker = page.locator("(//div[contains(@class,'form-row top-group-spacer hiddenWithDisabledProcessing noequalize insurance-container')])[1]");
        this.nameOfInsuracneProvider = page.locator("(//label[normalize-space()='Name of the insurance provider'])[1]");
        this.accomodationVietnamChecker = page.locator("(//div[contains(@class,'')])[150]");
        this.accomodationVietnamContactNumberChecker = page.locator("(//label[@for='form-field-accommodation-contact-phone-number'])[1]");
        this.occupationDetailsChecker = page.locator("(//div[normalize-space()='Occupation details'])[1]");
        this.employmentStatus = page.locator('#form-field-occupation-employment-type');
        this.jobPositionsChecker = page.locator("(//div[@class='fields-column column-50 mt-10'])[8]");
        this.nameOfComapnyChecker = page.locator("(//div[@class='fields-column column-50 mt-10'])[9]");
        this.adressOfCompanychecker = page.locator("(//div[@class='fields-column column-50 mt-10'])[10]");
        this.contactTelephonChecker = page.locator("(//div[@class='fields-column column-50 mt-10'])[11]");
        this.courseOfStudy = page.locator("(//div[contains(@class,'fields-column column-50 mt-10')])[12]");
        this.nameOfTheSchool = page.locator("(//div[contains(@class,'fields-column column-50 mt-10')])[13]");
        this.addressOfTheSchool = page.locator("(//div[contains(@class,'fields-column column-50 mt-10')])[14]");
        this.nameAgencyOrganization = page.locator("(//div[contains(@class,'fields-column column-50 mt-10')])[1]");
        this.contactNumberAgencyOrgaznizaton = page.locator("(//div[contains(@class,'fields-column column-50 mt-10')])[2]");
        this.addressAgencyOrganization = page.locator("(//div[contains(@class,'fields-column column-50 mt-10')])[3]");
        this.purposeOfContactsAgencyOrganization = page.locator("(//div[contains(@class,'fields-column column-50 mt-10')])[4]");
    }
    
    async fillPersonalDetails(
        givenName: string,
        surname: string,
        nationality: string,
        birthCountry: string,
        birthDay: number,
        birthMonth: number,
        birthYear: number,
        religion: string,
    ){
        const bMonth = Month(birthMonth);
        const bDay = Day(birthDay);
        const bYear = Year(birthYear);
        await allure.step("Wpisuje Imię", async () => {
            await this.givenName.fill(givenName);});
        await allure.step("Wpisuje Nazwisko", async () => {
            await this.surname.fill(surname);});
        await allure.step("Wybieram Kraj", async () => {
            await this.nationality.selectOption(nationality);});
        await allure.step("Wybieram miejsce urodzenia", async () => {
            await this.birthCountry.selectOption(birthCountry);});
        await allure.step("Wybieram dzień urodzenia", async () => {
            await this.birthDay.selectOption(String(bDay));});
        await allure.step("Wybieram miesiąc urodzenia", async () => {
            await this.birthMonth.selectOption(String(bMonth));});
        await allure.step("Wybieram rok urodzenia", async () => {
            await this.birthYear.selectOption(String(bYear));});
        await allure.step("Wybieram religie", async () => {
            await this.religion.selectOption(religion);});
    };

    async fillAdressDetails(
        houseAddress: string,
        cityAddress: string,
        countryAddress: string,
        provinceAddress: string,
        zipCodeAddress: string,
        phoneNumber: string,
        emailAddress: string,
    ){
        await allure.step("Wpisuje ulicę", async () => {
            await this.houseAddress.fill(houseAddress);});
        await allure.step("Wpisuję miasto", async () => {
            await this.cityAddress.fill(cityAddress);});
        await allure.step("Wybieram państwo", async () => {
            await this.countryAddress.selectOption(countryAddress);});
        await allure.step("Wpisuje prowincje", async () => {
            await this.provinceAddress.fill(provinceAddress);});
        await allure.step("Wpisuje kod pocztowy", async () => {
            await this.zipCodeAddress.fill(zipCodeAddress);});
        await allure.step("Wpisuje numer telefonu", async () => {
            await this.phoneNumber.fill(phoneNumber);});
        await allure.step("Wpisuje email i go powtarzam", async () => {
            await this.emailAddress.fill(emailAddress);
            await this.emailAddressRepeat.fill(emailAddress);});
        await allure.step("Wybieram płeć", async () => {
            await this.gender.click();});
        await allure.step("Zaznaczam regulamin", async () => {
            await this.terms.click();});
        await allure.step("Przechodzę do następnego kroku", async () => {
            await this.step1Finisher.click();});
    };

    async fillVisaDetails(
        purposeOfVisit: string,
        visaType: string,
        portOfEntry: string,
        lengthOfStay: string,
        portOfExit: string,
        startDateOfTravel: number
    ){
        await allure.step("Wybieram cel wizyty", async () => {
            await this.purposeOfVisit.selectOption(purposeOfVisit);});
        await allure.step("Wybieram typ vizy", async () => {
            await this.visaType.selectOption(visaType);});
        await allure.step("Wybieram port przybycia", async () => {
            await this.portOfEntry.selectOption(portOfEntry);});
        await allure.step("Wybieram datę przybycia", async () => {
            await this.travelStartDate.click();
            await this.page.locator(`(//a[@class='ui-state-default'])[${startDateOfTravel}]`).click();});
        await allure.step("Wybieram długość pobytu", async () => {
            await this.lengthOfStay.selectOption(lengthOfStay);});
        await allure.step("Wybieram port odlotu", async () => {
            await this.portOfExit.selectOption(portOfExit);});
    };

    async fillAccomodationDetails(
        address: string,
        provinceCity: string,
        district: string,
        accommodation: string,
        wardCommune: string,
        accomodationNumber: string
    ){
        await allure.step("Wpisuje adress", async () => {
            await this.address.fill(address);});
        await allure.step("Wybieram Provincje", async () => {
            await this.provinceCity.selectOption(provinceCity);});
        await allure.step("Wpisuje dzielnica", async () => {
            await this.district.fill(district);});
        await allure.step("Wpisuje nazwę hotelu", async () => {
            await this.accommodation.fill(accommodation);});
        await allure.step("Wpisuje numer kontaktowy", async () => {
            await this.accomodationNumber.fill(accomodationNumber);});
        
    };

    async EmergencyContacts(currentResidentialAddress: string,
        emergencyFullName: string,
        emergencyPhoneNumber: string,
        emergencyRelationship: string
    ){
        await allure.step("Wpisuje adres zamieszkania", async () => {
            await this.currentResidentialAddress.fill(currentResidentialAddress);});
        await allure.step("Wpisuje imię", async () => {
            await this.emergencyFullName.fill(emergencyFullName);});
        await allure.step("Wpisuje numer telefonu", async () => {
            await this.emergencyPhoneNumber.fill(emergencyPhoneNumber);});
        await allure.step("Wpisuje stopień pokrewieństwa", async () => {
            await this.emergencyRelationship.fill(emergencyRelationship);});
    }

    async Checkboxs(){
        await allure.step("Czy masz krewnych, zaznaczam nie", async () => {
            await this.relatives.click();});
        await allure.step("Czy byłeś kiedykolwiek aresztowany, zaznaczam nie", async () => {
            await this.arrest.click();});
        await allure.step("Czy byłeś w wietnamie, zaznaczam nie", async () => {
            await this.previousVisit.click();});
        await allure.step("Czy posiadasz inny paszport, zaznaczam nie", async () => {
            await this.otherPassportCheckbox.click();});
        await allure.step("Czy posiadasz kilka narodowości, zaznaczam nie", async () => {
            await this.multipleNationalitiesCheckbox.click();});
        await allure.step("Czy posiadasz inny wazny paszport, zaznaczam nie", async () => {
            await this.otherValidPassportCheckbox.click();});
    }

    async AddProducts(){
        await allure.step("Czy checesz ubezpieczenie, zaznaczam nie", async () => {
        await this.travelInsuranceCheckbox.click();});
        await allure.step("Czy chcesz ubezpieczyć wniosek, zaznaczam nie", async () => {
        await this.denialProtectionCheckbox.click();});
        await allure.step("Czy chcesz procesowanie expressowe na wniosek, zaznaczam nie", async () => {
        await this.expressProcessingNo.click();});
    }

    async Insurance(startdate, enddate){
        await allure.step("Czy chcesz ubezpieczenie, zaznaczam tak", async () => {
            await this.travelInsuranceCheckboxYes.click();});
        await allure.step("Wybieram date zaczęcia ubezpieczenia", async () => {
            await this.startInsuranceDate.click();
        await this.page.locator(`(//a[normalize-space()='${startdate}'])[1]`).click();});
            await allure.step("Wybieram datę zakończenia ubezpieczenia", async () => {
        await this.endInsuranceDate.click();
            await this.page.locator(`(//a[normalize-space()='${enddate}'])[1]`).click();});
        await allure.step("Akceptuje cenę ubezpieczenia", async () => {
            await this.acceptTermsPrice.click();});
        await allure.step("Zaznaczam regulamin", async () => {
            await this.termsInsurance.click();});
    }

    async FastTrack(flighttime, flightnumber){
        await allure.step("Czy chcesz fastrack, zaznaczam tak", async () => {
            await this.fastTrackYes.click();});
        await allure.step("Wprowadzam godzinę wylotu", async () => {
            await this.fastTrackFlightTime.fill(flighttime);});
        await allure.step("Wprowadzam numer lotu", async () => {
            await this.fastTrackFlightNumber.fill(flightnumber);});
    }

    async ProtectedVisa(){
        await allure.step("zabezpieczenie vizy, zaznaczam tak", async () => {
            await this.denialProtectionCheckboxYes.click();});
    }

    async ExpressVisa(){
        await allure.step("priorytetowe przetwarzanie vizy, zaznaczam tak", async () => {
            await this.expressProcessingYes.click();});
    }

    async SendForm(){
        await allure.step("Wysyłam wniosek", async () => {
            await this.step2Finisher.click();});
    }

    async fillPassportDetails(
        passportNumber: string,
        passportCountry: string,
        passportDateDay: number,
        passportDateMonth: number,
        passportDateYear: number,
        passportExpireDay: number,
        passportExpireMonth: number,
        passportExpireYear: number)
    {

        const isiueMonth = Month(passportDateMonth);
        const isiueDay = Day(passportDateDay);
        const isiueYear = Year(passportDateYear);
        const expiryDay = Day(passportExpireDay);
        const expiryMonth = Month(passportExpireMonth);
        const expiryYear = Year(passportExpireYear);
        await allure.step("Wpisuje numer paszportu", async () => {
        await this.passportNumber.fill(passportNumber);});
        await allure.step("Wpisuje państwo z paszportu", async () => {
        await this.passportCountry.selectOption(passportCountry);});
        await allure.step("Podaje dzień otrzymania paszportu", async () => {
        await this.passportDateDay.selectOption(String(isiueDay));});
        await allure.step("Podaje miesiąc otrzymania paszportu", async () => {
        await this.passportDateMonth.selectOption(String(isiueMonth));});
        await allure.step("Podaje rok otrzymania paszportu", async () => {
        await this.passportDateYear.selectOption(String(isiueYear));});
        await allure.step("Podaje dzień waznosci paszportu", async () => {
        await this.passportExpireDay.selectOption(String(expiryDay));});
        await allure.step("Podaje miesiąc otrzymania paszportu", async () => {
        await this.passportExpireMonth.selectOption(String(expiryMonth));});
        await allure.step("Podaje rok otrzymania paszportu", async () => {
        await this.passportExpireYear.selectOption(String(expiryYear));});
    };


    async AccommodationChecker(){
        await allure.step("Sprawdzam czy sekcja Accommodation details in Vietnam jest dostępna.", async () => {
            const header = await this.accomodationVietnamChecker.textContent();
            await expect(header).toContain("Accommodation details in Vietnam");});
        await allure.step("Sprawdzam czy pole Contact number jest dostępne.", async () => {
            const contactPhone = await this.accomodationVietnamContactNumberChecker.textContent();
            await expect(contactPhone).toContain("Contact number");});
    };

    async AgencyOrgaznizationChecker(){
        await allure.step("Sprawdzam czy pole Name jest dostępne.", async () => {
            const name = await this.nameAgencyOrganization.innerText();
            await expect(name).toContain("Name");});
        await allure.step("Sprawdzam czy pole Contact number jest dostępne.", async () => {
            const contactNumber = await this.contactNumberAgencyOrgaznizaton.textContent();
            await expect(contactNumber).toContain("Contact number");});
        await allure.step("Sprawdzam czy pole Address jest dostępne.", async () => {
            const address = await this.addressAgencyOrganization.textContent();
            await expect(address).toContain("Address");});
        await allure.step("Sprawdzam czy pole Purpose of contact jest dostępne.", async () => {
            const purpose = await this.purposeOfContactsAgencyOrganization.textContent();
            await expect(purpose).toContain("Purpose of contact");});
    };

    async OccupationDetailsCheckerEmployed(status){
        await allure.step("Sprawdzam czy sekcja Employment status jest dostępna.", async () => {
            await this.employmentStatus.selectOption(status);});
        if(status === 'employed' || status === 'self-employed'){
            await allure.step("Sprawdzam czy pole Job position jest dostępne.", async () => {
                const position = await this.jobPositionsChecker.textContent();
                await expect(position).toContain("Job position");});
            await allure.step("Sprawdzam czy pole Name of the company you work for jest dostępne.", async () => {
                const nameOfCompany = await this.nameOfComapnyChecker.textContent();
                await expect(nameOfCompany).toContain("Name of the company you work for");});
            await allure.step("Sprawdzam czy pole Address of the company you work for jest dostępne.", async () => {
                const adressOfCompanychecker = await this.adressOfCompanychecker.textContent();
                await expect(adressOfCompanychecker).toContain("Address of the company you work for");});
            await allure.step("Sprawdzam czy pole Contact telephone number jest dostępne.", async () => {
                const contactTelephonChecker = await this.contactTelephonChecker.textContent();
                await expect(contactTelephonChecker).toContain("Contact telephone number");});
        }
        if(status === 'student'){
            await allure.step("Sprawdzam czy pole Course of study jest dostępne.", async () => {
                const course = await this.courseOfStudy.textContent();
                await expect(course).toContain("Course of study");});
            await allure.step("prawdzam czy pole Name of the school/university jest dostępne.", async () => {
                const nameOfTheSchool = await this.nameOfTheSchool.textContent();
                await expect(nameOfTheSchool).toContain("Name of the school/university");});
            await allure.step("prawdzam czy pole Address of the school/universit jest dostępne.", async () => {
                const addressOfTheSchool = await this.addressOfTheSchool.textContent();
                await expect(addressOfTheSchool).toContain("Address of the school/university");});
            await allure.step("prawdzam czy pole Contact telephone number jest dostępne.", async () => {
                const contactTelephonChecker = await this.contactTelephonChecker.textContent();
                await expect(contactTelephonChecker).toContain("Contact telephone number");});
        }
    };

    async DoYouHaveVaildIdentityCardChecker(){
        await allure.step("Sprawdzam czy sekcja Do you have a valid identitity card? jest dostępna.", async () => {
            const vaild = await this.vaildIdentitiyCardChecker.textContent();
            await expect(vaild).toContain('Do you have a valid identity card?');});
        await allure.step("Zaznaczam opcje tak.", async () => {
            await this.vaildIdentitiyCardYes.click();});
        await allure.step("Sprawdzam czy pojawiło się pole Your ID card number.", async () => {
            const yourIdCard = await this.yourIdCard.textContent();
            await expect(yourIdCard).toContain('Your ID card number');});
    };

    async DoYouHoldTravelInsurance(choose){
        await allure.step("Sprawdzam czy sekcja Do you hold travel insurance? jest dostępna", async () => {
            const holdTravel = await this.doYouHoldInsuracneCard.textContent();
            await expect(holdTravel).toContain('Do you hold travel insurance?');});
        if(choose === 'yes'){
            await allure.step("Klikam tak i sprawdzam czy pokazało się pole Name of the insurance provider", async () => {
            await this.doYouHoldInsuracneCardYes.click();
            const nameOfTheInsurance = await this.nameOfInsuracneProvider.textContent();
            await expect(nameOfTheInsurance).toContain("Name of the insurance provider");});
        }
        else
        {
            await allure.step("Klikam nie i sprawdzam czy pokazała się sekcja Would you like to add travel insurance?", async () => {
            await this.doYouHoldInsuracneCardNo.click();
            const insuranceChecker = await this.insuranceChecker.textContent();
            await expect(insuranceChecker).toContain("Would you like to add travel insurance?");});
        }
    }

    async DoYouHoldTravelInsuranceHiden(){
        await allure.step("Sprawdzam czy sekcja Do you hold travel insurance? jest ukryta.", async () => {
            await this.doYouHoldInsuracneCard.isHidden();});
    }

    async DoYouHaveVaildIdentityCardHiden(){
        await allure.step("Sprawdzam czy sekcja Do you have a valid identitity card? jest ukryta.", async () => {
            await this.vaildIdentitiyCardChecker.isHidden();});
    };

    async OccupationDetailsEmployedHiden(){
        await allure.step("Sprawdzam czy sekcja Employment status jest ukryta.", async () => {
            await this.employmentStatus.isHidden();});
    }

}
