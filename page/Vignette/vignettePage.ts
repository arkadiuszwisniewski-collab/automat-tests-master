import { expect, Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";
import { Day, Month, Year } from "../../data/calendar";

export class VignetteForm {

    readonly page: Page;
    readonly vehicleTypeCar: Locator;
    readonly vehicleTypeMotor: Locator;
    readonly vehicleTypeTrailer: Locator;
    readonly vehicleTypeVan: Locator;
    readonly vehicleTypeCamping: Locator;
    readonly vehicleTypeBiogas: Locator;

    readonly fuelTypeStandard: Locator;
    readonly fuelTypeNaturalGas: Locator;
    readonly fuelTypeBiomethane: Locator;
    readonly fuelTypePlugInHybrid: Locator;

    readonly duration10Days: Locator;
    readonly duration7Days: Locator;
    readonly duration20Days: Locator;
    readonly duration30Days: Locator;
    readonly duration60Days: Locator;
    readonly duration2Month: Locator;
    readonly duration3Month: Locator;
    readonly duration12Month: Locator;
    readonly duration1Year: Locator;
    readonly duration1YearSwiss: Locator;
    readonly durationNoVignette: Locator;

    readonly routeDecision: Locator;
    readonly tollBosruckInit: Locator;
    readonly tollGlenialmInit: Locator;
    readonly tollTauernInit: Locator;
    readonly tollBrennerInit: Locator
    readonly tollArlbergInit: Locator
    readonly tollBosruckTwoJourneys: Locator;
    readonly tollGleinalmTwoJourneys: Locator;
    readonly tollTauernTwoJourneys: Locator;
    readonly tollTauernYearlyPass: Locator;
    readonly tollBrennerTwoJourneys: Locator;
    readonly tollBrennerYearlyPass: Locator;
    readonly tollArlbergTwoJourneys: Locator;
    readonly tollArlbergYearlyPass: Locator;

    readonly invoiceCheckbox: Locator;
    readonly days: Locator;
    readonly date: Locator;
    readonly nextStepButton: Locator;

    readonly registrationCountryVehicle: Locator;
    readonly licencePlateInput: Locator;
    readonly licencePlateConfirmInput: Locator;
    readonly vinNumber: Locator;

    readonly nameInput: Locator;
    readonly surnameInput: Locator;
    readonly emailInput: Locator;
    readonly emailConfirmInput: Locator;
    readonly phoneNumberInput: Locator;

    readonly termsCheckboxAustria: Locator;
    readonly termsCheckbox: Locator;
    readonly invoice: Locator;
    readonly expressCheckbox: Locator;
    readonly insuranceCheckbox: Locator;
    readonly insuranceName: Locator;
    readonly insuranceSurname: Locator;

    readonly insuranceDayOfBirth: Locator;
    readonly insuranceMonthOfBirth: Locator;
    readonly insuranceYearOfBirth: Locator;

    readonly insuranceDayOfStart: Locator;
    readonly insuranceMonthOfStart: Locator;
    readonly insuranceYearOfStart: Locator;

    readonly insuranceDayOfEnd: Locator;
    readonly insuranceMonthOfEnd: Locator;
    readonly insuranceYearOfEnd: Locator;

    readonly testModePay: Locator
    private priceBeforePayment: number | null = null;

    constructor(page: Page) {
        this.page = page;
        this.vehicleTypeCar = page.locator('//label[@class = "radioSquareWithIcon" and @for = "field[vehicle-type-auto]"]');
        this.vehicleTypeMotor = page.locator('//label[@class = "radioSquareWithIcon" and @for = "field[vehicle-type-moto]"]');
        this.vehicleTypeTrailer = page.locator('//label[@class = "radioSquareWithIcon" and @for = "field[vehicle-type-trailer]"]');
        this.vehicleTypeVan = page.locator('//label[@class = "radioSquareWithIcon" and @for = "field[vehicle-type-auto-van]"]');
        this.vehicleTypeCamping = page.locator('//label[@for = "field[vehicle-type-auto-camping]"]');
        this.vehicleTypeBiogas = page.locator('//span[@class="optionChecker"]');

        this.fuelTypeStandard = page.locator('//label[@class = "radioSquareWithDescription" and @for = "field[eco-vehicle-powered-by-standard]"]');
        this.fuelTypeNaturalGas = page.locator('//label[@class = "radioSquareWithDescription" and @for = "field[eco-vehicle-powered-by-natural-gas]"]');
        this.fuelTypeBiomethane = page.locator('//label[@class = "radioSquareWithDescription" and @for = "field[eco-vehicle-powered-by-biomethane]"]');
        this.fuelTypePlugInHybrid = page.locator('//label[@class = "radioSquareWithDescription" and @for = "field[eco-vehicle-powered-by-hybrid]"]');

        this.duration10Days = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-10-days]"]');
        this.duration7Days = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-7-days]"]');
        this.duration20Days = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-20-days]"]');
        this.duration30Days = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-30-days]"]');
        this.duration60Days = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-60-days]"]');
        this.duration2Month = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-2-month]"]');
        this.duration3Month = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-3-month]"]');
        this.duration12Month = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-12-month]"]');
        this.duration1Year = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-1-year]"]');
        this.duration1YearSwiss = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-1-year-2026]"]');
        this.durationNoVignette = page.locator('//label[@class="radioSquareWithTextOnly" and @for="field[vignette-type-no-vignette]"]');

        this.routeDecision = page.locator('//span[@class="label" and @for="field-digital-route-toll-question"]');
        this.tollBosruckInit = page.locator('(//span[@class="text"])[1]');
        this.tollBosruckTwoJourneys = page.locator("(//span[@class='radioIndicator'])[2]");
        this.tollGlenialmInit = page.locator('(//span[@class="text"])[2]');
        this.tollGleinalmTwoJourneys = page.locator("(//span[@class='radioIndicator'])[4]");
        this.tollTauernInit = page.locator('(//span[@class="text"])[3]');
        this.tollTauernTwoJourneys = page.locator("(//span[@class='radioIndicator'])[6]");
        this.tollTauernYearlyPass = page.locator("(//span[@class='radioIndicator'])[7]");
        this.tollBrennerInit = page.locator('(//span[@class="text"])[4]');
        this.tollBrennerTwoJourneys = page.locator("(//span[@class='radioIndicator'])[9]");
        this.tollBrennerYearlyPass = page.locator("(//span[@class='radioIndicator'])[10]");
        this.tollArlbergInit = page.locator('(//span[@class="text"])[5]');
        this.tollArlbergTwoJourneys = page.locator("(//span[@class='radioIndicator'])[12]");
        this.tollArlbergYearlyPass = page.locator("(//span[@class='radioIndicator'])[13]");

        this.days = page.locator('//div[@class="day-item" and @data-time][not(contains(@class, "is-locked"))]');
        this.invoiceCheckbox = page.locator('#field-country');
        this.date = page.locator('.day-item');
        this.nextStepButton = page.locator('(//button[@class="btn btn-filled btn-blue"])[1]');

        this.registrationCountryVehicle = page.locator('select[name="field[license-plate-country]"]');
        this.licencePlateInput = page.locator('#field\\[license-plate-number\\]');
        this.licencePlateConfirmInput = page.locator('#field\\[license-plate-number-repeat\\]');
        this.vinNumber = page.locator('#field\\[vin-number\\]');

        this.nameInput = page.locator('#field-name');
        this.surnameInput = page.locator('#field-surname');
        this.emailInput = page.locator('#field-contact-email');
        this.emailConfirmInput = page.locator('#field-contact-email-repeat');
        this.phoneNumberInput = page.locator('//input[@class="phoneNumber__input defaultText" and @type="number"]');
        this.invoice = page.locator('(//span[@class="optionChecker"])[1]');
        this.termsCheckboxAustria = page.locator('(//span[@class="optionChecker"])[5]');
        this.termsCheckbox = page.locator('(//span[@class="optionChecker"])[4]');

        this.expressCheckbox = page.locator('//span[@class="label" and @for="field-express-processing"]');
        this.insuranceCheckbox = page.locator('//span[@class="label" and @for="field-insurance"]');
        this.insuranceName = page.locator('#field-insurance-passengers-1-name');
        this.insuranceSurname = page.locator('#field-insurance-passengers-1-surname');
        this.insuranceDayOfBirth = page.locator('#insurance-passengers-1-date-of-birth-day');
        this.insuranceMonthOfBirth = page.locator('#insurance-passengers-1-date-of-birth-month')
        this.insuranceYearOfBirth = page.locator('#insurance-passengers-1-date-of-birth-year')
        this.insuranceDayOfStart = page.locator('#insurance-start-date-day');
        this.insuranceMonthOfStart = page.locator('#insurance-start-date-month');
        this.insuranceYearOfStart = page.locator('#insurance-start-date-year');
        this.insuranceDayOfEnd = page.locator('#insurance-end-date-day');
        this.insuranceMonthOfEnd = page.locator('#insurance-end-date-month');
        this.insuranceYearOfEnd = page.locator('#insurance-end-date-year');



        this.testModePay = page.locator('(//button[@id=\'test-mode-btn\'])[1]')
        
    }

async setVehicleType(vehicle: string) {
  await allure.step(`Wybieram typ pojazdu: ${vehicle}`, async () => {
    switch (vehicle) {
      case "car":
        await this.vehicleTypeCar.click();
        break;

      case "moto":
        await this.vehicleTypeMotor.click();
        break;

      case "trailer":
        await this.vehicleTypeTrailer.click();
        break;

        case "van":
        await this.vehicleTypeVan.click();
        break;

        case "camping":
        await this.vehicleTypeCamping.click();
        break;

      default:
        throw new Error(`Nieznany typ pojazdu: ${vehicle}`);
    }
  });
}
    async setFuelType() {
        await allure.step("Wybieram typ paliwa: biometan ", async () => {
            await this.fuelTypeBiomethane.click();
        });
    }


    async setDuration(duration: string, date: string) {
        console.info(`choosing time : ${duration} and ${date} date`);

        const durationsMap: { [key: string]: Locator } = {
            "7d": this.duration7Days,
            "10d": this.duration10Days,
            "20d": this.duration20Days,
            "30d": this.duration30Days,
            "60d": this.duration60Days,
            "2m": this.duration2Month,
            "3m": this.duration3Month,
            "12m": this.duration12Month,
            "1y": this.duration1Year,
            "1ySwiss": this.duration1YearSwiss
        };

        if (durationsMap[duration]) {
            await durationsMap[duration].click();

            if (date === "short" || date === "long") {
                const dayElements = await this.days.all();
                const shortDates: Locator[] = [];
                const longDates: Locator[] = [];

                for (const day of dayElements) {
                    const text = await day.textContent();
                    const dayNumber = parseInt(text || "0");
                    if (!isNaN(dayNumber)) {
                        if (dayNumber >= 15) {
                            shortDates.push(day);
                        } else {
                            longDates.push(day);
                        }
                    }
                }

                if (date === "short" && shortDates.length > 0) {
                    await shortDates[0].click();
                } else if (date === "long" && longDates.length > 0) {
                    await longDates[longDates.length - 1].click();
                }
            }
        } else {
            await this.durationNoVignette.click();
        }
    }

    async setRouteToll() {
        await allure.step("Wybieram route toll", async () => {
            await this.routeDecision.click();
            await this.tollBosruckInit.click();
            await this.tollBosruckTwoJourneys.click();
        });
    }

    async nextStepInitialize(step: any) {
        await allure.step("Przechodze na następny step", async () => {
            await this.nextStepButton.first().click();
        });
    }

    async fillRegistration(country: string, plateNumbers: string) {
        await allure.step("Wybieram kraj", async () => {
            await this.registrationCountryVehicle.selectOption(country, { force: true });

        });
        await allure.step("wpisuje tablice", async () => {
            await this.licencePlateInput.fill(plateNumbers);
            await this.licencePlateConfirmInput.fill(plateNumbers);
        });
    }

    async fillVin(vin) {
        await allure.step("Wpisuje number VIN", async () => {
            await this.vinNumber.fill(vin);

        });
    }


    async fillPersonalInformation(name:string, surname:string, email: string, phoneNr: string) {
        await allure.step("Wypełniam imie oraz nazwisko", async () => {
            await this.nameInput.fill(name)
            await this.surnameInput.fill(surname);
        });
        await allure.step("Wypełniam adres email", async () => {
            await this.emailInput.fill(email)
            await this.emailConfirmInput.fill(email);
        });
        await allure.step("Wypełniam numer telefonu", async () => {
            await this.phoneNumberInput.fill(phoneNr);
        });
        await allure.step("Zapisuję cenę przed płatnością", async () => {
            const priceSelector = '#totalPrice';
            const locator = this.page.locator(priceSelector);
            const text = await locator.innerText();
            const clean = text.replace(/[^\d.]/g, ""); 
            this.priceBeforePayment = parseFloat(clean);
        });  
    }

    async fillProducts(firstName: string, surname:string, birthDay:string, birthMonth:string, birthYear:string, insuranceDay:string, insuranceStartMonth:string, insuranceEndMonth:string, insuranceYear:string) {
        await allure.step("Zaznaczam express processing", async () => {
            await this.expressCheckbox.first().click();
        });
        await allure.step("Wypełniam ubezpieczenie telefonu", async () => {
            await this.insuranceCheckbox.first().click();
        });
        await allure.step("Wypełniam imie oraz nazwisko dla ubezpieczenia", async () => {
            await this.insuranceName.fill(firstName);
            await this.insuranceSurname.fill(surname);
        });
        await allure.step("Wypełniam datę urodzenia dla ubezpieczenia", async () => {
            await this.insuranceDayOfBirth.selectOption(birthDay);
            await this.insuranceMonthOfBirth.selectOption(birthMonth);
            await this.insuranceYearOfBirth.selectOption(birthYear);
        });
        await allure.step("Wypełniam długość ubezpieczenia", async () => {
            await this.insuranceDayOfStart.selectOption(insuranceDay);
            await this.insuranceMonthOfStart.selectOption(insuranceStartMonth);
            await this.insuranceYearOfStart.selectOption(insuranceYear);
            await this.insuranceDayOfEnd.selectOption(insuranceDay);
            await this.insuranceMonthOfEnd.selectOption(insuranceEndMonth);
            await this.insuranceYearOfEnd.selectOption(insuranceYear);
        });
    }


    async fillTermsCheckbox(country?: string) {
        await allure.step("Zaznaczam checkboxy z termsami", async () => {
            if (country === "austria") {
                await this.termsCheckboxAustria.click();
            } else {
                await this.termsCheckbox.click();
            }
        });
    }

    async payTestMode() {
        await allure.step("opłacam testowo winiete", async () => {
            await this.testModePay.click();
        });
        await allure.step("Sprawdzam cenę na stronie płatności i porównuję z wcześniejszą", async () => {
            const paymentSelector = '#button-text'; 
            const locator = this.page.locator(paymentSelector).last();
            const text = await locator.innerText();
            const clean = text.replace(/[^\d.]/g, "");
            const priceAtPayment = parseFloat(clean);

            if (this.priceBeforePayment === null) {
                throw new Error("Nie zapisano ceny przed płatnością!");
            }

            expect(priceAtPayment).toBeCloseTo(this.priceBeforePayment, 2);
            console.log(`✅ Ceny na stronie płatności są zgodne: ${priceAtPayment} = ${this.priceBeforePayment}`);
        });
    }

    async verifyPriceAfterPayment() {
    await allure.step(`ponownie sprawdzam cenę`, async () => {

        const priceSelector = '#totalPrice'; 
        const locator = this.page.locator(priceSelector);
        const text = await locator.innerText();
        const clean = text.replace(/[^\d.]/g, "");
        const priceAfterDelay = parseFloat(clean);

        if (this.priceBeforePayment === null) {
            throw new Error("Nie zapisano ceny przed płatnością!");
        }

        expect(priceAfterDelay).toBeCloseTo(this.priceBeforePayment, 2);
        console.log(`✅ Cena na ty-page zgadza się z poprzednią: ${priceAfterDelay} = ${this.priceBeforePayment}`);
    });
}
}






