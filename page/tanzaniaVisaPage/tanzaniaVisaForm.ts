import { Locator, Page } from "@playwright/test";
import {Day, Month, Year} from "../../data/calendar";
import * as allure from "allure-js-commons";

export class TanzanianVisaForm {
    readonly page: Page;
    readonly emailAddress: Locator;
    readonly emailAddressRepeat: Locator;
    readonly givenName: Locator;
    readonly surname: Locator;
    readonly birthDay: Locator;
    readonly birthMonth: Locator;
    readonly birthYear: Locator;
    readonly birthCountry: Locator;
    readonly birthCity: Locator;
    readonly nationality: Locator;
    readonly gender: Locator;
    readonly maritalStatus: Locator;
    readonly termsCheckbox: Locator;
    readonly nextStepButton: Locator;
    readonly purposeOfTravel: Locator;
    readonly travelDate: Locator;
    readonly travelDateSelect: Locator;
    readonly passportNumber: Locator;
    readonly passportCountry: Locator;
    readonly passportAuthority: Locator;
    readonly passportIssueDay: Locator;
    readonly passportIssueMonth: Locator;
    readonly passportIssueYear: Locator;
    readonly passportExpiryDay: Locator;
    readonly passportExpiryMonth: Locator;
    readonly passportExpiryYear: Locator;
    readonly contactStreet: Locator;
    readonly contactCity: Locator;
    readonly contactCountry: Locator;
    readonly contactPhone: Locator;
    readonly employmentStatus: Locator;
    readonly occupation: Locator;
    readonly portOfArrival: Locator;
    readonly visitLength: Locator;
    readonly hotelName: Locator;
    readonly nextCountry: Locator;
    readonly firstVisitCheckbox: Locator;
    readonly denyTravelInsuranceCheckbox: Locator;
    readonly denyDenialCheckbox: Locator;
    readonly acceptTravelInsuranceCheckbox: Locator;
    readonly insuranceEndDatePreview: Locator;
    readonly insuranceEndDate: Locator;
    readonly insuranceStartDate: Locator;
    readonly insuranceDatePreview: Locator;
    readonly insuranceConfirm: Locator;
    readonly confirmInsuranceCheckbox: Locator;
    readonly acceptDenialCheckbox: Locator;
    readonly confirmAndPayButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailAddress = page.locator("#form-field-contact-email");
        this.emailAddressRepeat = page.locator("#form-field-contact-email-repeat");
        this.givenName = page.locator("#form-field-name");
        this.surname = page.locator("#form-field-surname");
        this.birthDay = page.locator("[name='form[birth-day]']");
        this.birthMonth = page.locator("[name='form[birth-month]']");
        this.birthYear = page.locator("[name='form[birth-year]']");
        this.birthCountry = page.locator("[name='form[birth-country]']");
        this.birthCity = page.locator("[name='form[birth-city]']");
        this.nationality = page.locator("[name='form[nationality]']");
        this.gender = page.locator('(//input[@name="form[gender]"])[1]');
        this.maritalStatus = page.locator('#form-field-martial-status');
        this.termsCheckbox = page.locator('#form-field-terms-accept-all-checkboxes');
        this.nextStepButton = page.locator("(//button[@role='button'])[1]");
        this.purposeOfTravel = page.locator("#form-field-purpose");
        this.travelDate = page.locator("[name='form[flight-date]']");
        this.travelDateSelect = page.locator("(//table[@class='ui-datepicker-calendar'])[2]");
        this.passportNumber = page.locator("[name='form[passport-number]']");
        this.passportCountry = page.locator("[name='form[passport-country]']");
        this.passportAuthority = page.locator("[name='form[passport-authority]']");
        this.passportIssueDay = page.locator("[name='form[passport-issue-day]']");
        this.passportIssueMonth = page.locator("[name='form[passport-issue-month]']");
        this.passportIssueYear = page.locator("[name='form[passport-issue-year]']");
        this.passportExpiryDay = page.locator("[name='form[passport-expiry-day]']");
        this.passportExpiryMonth = page.locator("[name='form[passport-expiry-month]']");
        this.passportExpiryYear = page.locator("[name='form[passport-expiry-year]']");
        this.contactStreet = page.locator("[name='form[contact-street]']");
        this.contactCity = page.locator("[name='form[contact-city]']");
        this.contactCountry = page.locator("[name='form[contact-country]']");
        this.contactPhone = page.locator("[name='form[contact-phone]']");
        this.employmentStatus = page.locator("#form-field-employment-status");
        this.occupation = page.locator("#form-field-employment-occupation");
        this.portOfArrival = page.locator("[name='form[visit-port-arrival]']");
        this.visitLength = page.locator("[name='form[visit-length]']");
        this.hotelName = page.locator("[name='form[visit-hotel-name]']");
        this.nextCountry = page.locator("[name='form[visit-next-country-after]']");
        this.firstVisitCheckbox = page.locator('(//input[@name="form[visit-last]"])[2]');
        this.denyTravelInsuranceCheckbox = page.locator('(//input[@name="form[travel-insurance]"])[2]');
        this.denyDenialCheckbox = page.locator('(//input[@name="form[denial-protection]"])[2]');
        this.acceptTravelInsuranceCheckbox = page.locator('(//input[@name="form[travel-insurance]"])[1]');
        this.insuranceDatePreview = page.locator('(//input[@name="form[travel-insurance-start-date]"])');
        this.insuranceStartDate = page.locator("//a[@class='ui-state-default']");
        this.insuranceEndDatePreview = page.locator('(//input[@name="form[travel-insurance-end-date]"])');
        this.insuranceEndDate = page.locator("//a[@class='ui-state-default']");
        this.insuranceConfirm = page.locator("(//div[@class='custom-control-container'])[11]")
        this.confirmInsuranceCheckbox = page.locator("(//label[@for='form-field-insurance-terms'])[1]")
        this.acceptDenialCheckbox = page.locator('(//input[@name="form[denial-protection]"])[1]');
        this.confirmAndPayButton = page.locator("(//button[@role='button'])[3]");
    }

    async fillPersonalDetails(email: string, givenName: string, surname: string, day: number, month: number, year: number, country: string, city: string , nationality: string, maritalStatus: string
    ) {
        const xMonths = Month(month);
        const xDay = Day(day);
        const xYear = Year(year);

        await allure.step("Wprowadzam adres email", async () => {
            await this.emailAddress.fill(email);
        });

        await allure.step("Powtarzam adres email", async () => {
            await this.emailAddressRepeat.fill(email);
        });

        await allure.step("Wprowadzam imię", async () => {
            await this.givenName.fill(givenName);
        });

        await allure.step("Wprowadzam nazwisko", async () => {
            await this.surname.fill(surname);
        });

        await allure.step("Wybieram dzień urodzin", async () => {
            await this.birthDay.selectOption(String(xDay));
        });

        await allure.step("Wybieram miesiąc urodzin", async () => {
            await this.birthMonth.selectOption(String(xMonths));
        });

        await allure.step("Wybieram rok urodzin", async () => {
            await this.birthYear.selectOption(String(xYear));
        });

        await allure.step("Wybieram kraj urodzin", async () => {
            await this.birthCountry.selectOption(country);
        });

        await allure.step("Wprowadzam miasto urodzin", async () => {
            await this.birthCity.fill(city);
        });

        await allure.step("Wybieram narodowość", async () => {
            await this.nationality.selectOption(nationality);
        });

        await allure.step("Klikam na płeć", async () => {
            await this.gender.click();
        });

        await allure.step("Wybieram status cywilny", async () => {
            await this.maritalStatus.selectOption(maritalStatus);
        });

        await allure.step("Akceptuję regulamin", async () => {
            await this.termsCheckbox.click();
        });

        await allure.step("Klikam na przycisk następnego kroku", async () => {
            await this.nextStepButton.click();
        });
    }


    async fillTravelDetails(purpose: string) {
        await allure.step("Wybieram cel podróży", async () => {
            await this.purposeOfTravel.selectOption(purpose);
        });

        await allure.step("Klikam na datę podróży", async () => {
            await this.travelDate.click();
        });

        await allure.step("Wybieram datę podróży", async () => {
            await this.travelDateSelect.click();
        });
    }


    async fillPassportDetails(number: string, country: string, authority: string, issuingDay: number, issuingMonth: number, issuingYear: number, expiringDay: number, expiringMonth: number, expiringYear: number) {
        const issueMonth = Month(issuingMonth);
        const issueDay = Day(issuingDay);
        const issueYear = Year(issuingYear);
        const expiryDay = Day(expiringDay);
        const expiryMonth = Month(expiringMonth);
        const expiryYear = Year(expiringYear);

        await allure.step("Wprowadzam numer paszportu", async () => {
            await this.passportNumber.fill(String(number));
        });

        await allure.step("Wybieram kraj paszportu", async () => {
            await this.passportCountry.selectOption(country);
        });

        await allure.step("Wprowadzam organ wydający paszport", async () => {
            await this.passportAuthority.fill(authority);
        });

        await allure.step("Wybieram dzień wydania paszportu", async () => {
            await this.passportIssueDay.selectOption(String(issueDay));
        });

        await allure.step("Wybieram miesiąc wydania paszportu", async () => {
            await this.passportIssueMonth.selectOption(String(issueMonth));
        });

        await allure.step("Wybieram rok wydania paszportu", async () => {
            await this.passportIssueYear.selectOption(String(issueYear));
        });

        await allure.step("Wybieram dzień wygaśnięcia paszportu", async () => {
            await this.passportExpiryDay.selectOption(String(expiryDay));
        });

        await allure.step("Wybieram miesiąc wygaśnięcia paszportu", async () => {
            await this.passportExpiryMonth.selectOption(String(expiryMonth));
        });

        await allure.step("Wybieram rok wygaśnięcia paszportu", async () => {
            await this.passportExpiryYear.selectOption(String(expiryYear));
        });
    }


    async fillContactDetails(street: string, city: string, country: string, phone: string ) {
        await allure.step("Wprowadzam ulicę kontaktową", async () => {
            await this.contactStreet.fill(street);
        });

        await allure.step("Wprowadzam miasto kontaktowe", async () => {
            await this.contactCity.fill(city);
        });

        await allure.step("Wybieram kraj kontaktowy", async () => {
            await this.contactCountry.selectOption(country);
        });

        await allure.step("Wprowadzam numer telefonu", async () => {
            await this.contactPhone.fill(phone);
        });
    }

    async finalizeForm(occupation: string, arrivalPort: string, visitLength: string, hotelName: string, nextCountry: string) {
        await allure.step("Wybieram status zatrudnienia", async () => {
            await this.employmentStatus.selectOption('self-employed');
        });

        await allure.step("Wprowadzam zawód", async () => {
            await this.occupation.fill(occupation);
        });

        await allure.step("Wybieram port przyjazdu", async () => {
            await this.portOfArrival.selectOption(arrivalPort);
        });

        await allure.step("Wprowadzam długość wizyty", async () => {
            await this.visitLength.fill(visitLength);
        });

        await allure.step("Wprowadzam nazwę hotelu", async () => {
            await this.hotelName.fill(hotelName);
        });

        await allure.step("Wybieram następny kraj", async () => {
            await this.nextCountry.selectOption(nextCountry);
        });

        await allure.step("Zaznaczam checkbox 'First Visit'", async () => {
            await this.firstVisitCheckbox.click();
        });
    }


    async denyProducts() {
        await allure.step("Zaznaczam checkbox dla odrzucenia ubezpieczenia podróży", async () => {
            await this.denyTravelInsuranceCheckbox.click();
        });

        await allure.step("Zaznaczam checkbox dla odrzucenia denial protection", async () => {
            await this.denyDenialCheckbox.click();
        });
    }

    async acceptInsurance(startDay: number, endDay: number) {
        await allure.step("Zaznaczam checkbox dla akceptacji ubezpieczenia podróży", async () => {
            await this.acceptTravelInsuranceCheckbox.click();
        });

        await allure.step("Klikam na podgląd daty ubezpieczenia", async () => {
            await this.insuranceDatePreview.click();
        });

        await allure.step("Wybieram datę rozpoczęcia ubezpieczenia", async () => {
            await this.insuranceStartDate.nth(startDay).click();
        });

        await allure.step("Klikam na podgląd daty zakończenia ubezpieczenia", async () => {
            await this.insuranceEndDatePreview.click();
        });

        await allure.step("Wybieram datę zakończenia ubezpieczenia", async () => {
            await this.insuranceEndDate.nth(endDay).click();
        });

        await allure.step("Klikam na potwierdzenie ubezpieczenia", async () => {
            await this.insuranceConfirm.click();
        });

        await allure.step("Zaznaczam checkbox dla potwierdzenia ubezpieczenia", async () => {
            await this.confirmInsuranceCheckbox.click();
        });
    }

    async acceptDenial(){
        await allure.step("Zaznaczam checkbox dla akceptacji denial protection", async () => {
            await this.acceptDenialCheckbox.click();
        });
    }
    async finishApplication() {
        await allure.step("Klikam na przycisk 'Potwierdź i zapłać'", async () => {
            await this.confirmAndPayButton.click();
        });
    }
}

