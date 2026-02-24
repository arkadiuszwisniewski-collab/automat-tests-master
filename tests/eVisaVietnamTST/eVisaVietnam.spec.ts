import { test, expect } from '@playwright/test';
import { EVisaVietnamHomePage } from "../../page/eVisaVietnamPage/eVisaVietnamHomePage";
import { VietnamSattelite } from '../../page/eVisaVietnamPage/eVisaVietnamPage';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import * as fs from 'fs';
import { loadTestData } from "../../utils/loadTestData";


let vietnamSattelite: VietnamSattelite;
let eVisaVietnamHomePage: EVisaVietnamHomePage
let securePaymentPage: SecurePaymentsPage;
let thxPage: ThanksPage;

const rawNationality = fs.readFileSync('../automat-tests/nationality/nationality.json', 'utf-8');
const rawOtherNationality = fs.readFileSync('../automat-tests/nationality/otherNationality.json', 'utf-8');
const tstNationality = JSON.parse(rawNationality);
const tstOther = JSON.parse(rawOtherNationality);

const destination = "vietnam"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach(async ({ page }) =>
{
    await page.goto('/');
    vietnamSattelite = new VietnamSattelite(page);
    eVisaVietnamHomePage = new EVisaVietnamHomePage(page);
    thxPage = new ThanksPage(page);
    securePaymentPage = new SecurePaymentsPage(page);
});

test.describe("@smoke Podstawowe złożenie wniosku bez produktów dodatkowych", ()=>{
    test('Complete form and proceed', async ({ page }) =>
    {
        var currentTime = new Date();
        var td = Number(currentTime.getDate());
        await eVisaVietnamHomePage.applyButton.click();
        await vietnamSattelite.fillPersonalDetails(record.givenName,record.surname, record.nationality, record.countryOfBirth , 1, 2, 2000,record.religion);
        page.on("console", msg => console.log("BROWSER LOG:", msg.text()));
page.on("pageerror", err => console.log("PAGE ERROR:", err.message));
        await vietnamSattelite.fillAdressDetails(record.streetAddress,record.city,record.countryOfIssue,record.province,record.zipCode,record.phoneNumber,record.email);
        await vietnamSattelite.fillVisaDetails(record.typeOfVisaBusiness, record.visaType,record.portOfEntry,record.lenghtOfStay,record.portOfExit, td+8)
        await vietnamSattelite.fillPassportDetails(record.passportNumber,record.countryOfIssue, td, 12, 2024, td, 12, 2030);
        await vietnamSattelite.fillAccomodationDetails(record.streetAddress, record.provinceCity, record.city, record.accommodation, record.city, record.phoneNumber);
        await vietnamSattelite.EmergencyContacts(record.streetAddress, record.fatherName, record.phoneNumber, record.maritalStatus);
        await vietnamSattelite.Checkboxs();
        await vietnamSattelite.AddProducts();
        await vietnamSattelite.SendForm();
        await expect(page).toHaveURL(/payment/);
        await securePaymentPage.TestModePay();
        if (env === 'tst'){
            const currencyOnSp = await securePaymentPage.CheckPrice();
        await thxPage.PaymentsCheckerDatabase(currencyOnSp);}
    });
})

test.describe("@smoke Podstawowe złożenie wniosku z produktami dodatkowymi", ()=>{
    test('Complete form with add products and proceed', async ({ page }) =>
    {
        var currentTime = new Date();
        var td = Number(currentTime.getDate());
        await eVisaVietnamHomePage.applyButton.click();
        await vietnamSattelite.fillPersonalDetails(record.givenName,record.surname, record.nationality, record.countryOfBirth, 1, 2, 2000,record.religion);
        await vietnamSattelite.fillAdressDetails(record.streetAddress,record.city,record.countryOfIssue,record.province,record.zipCode,record.phoneNumber,record.email);
        await vietnamSattelite.fillVisaDetails(record.typeOfVisaBusiness, record.visaType,record.fastTrackPortOfEntry,record.lenghtOfStay,record.portOfExit, td+8)
        await vietnamSattelite.fillPassportDetails(record.passportNumber,record.countryOfIssue, td, 12, 2024, td, 12, 2030);
        await vietnamSattelite.fillAccomodationDetails(record.streetAddress, record.provinceCity, record.city, record.accommodation, record.city, record.phoneNumber);
        await vietnamSattelite.EmergencyContacts(record.streetAddress, record.fatherName, record.phoneNumber, record.maritalStatus);
        await vietnamSattelite.Checkboxs();
        await vietnamSattelite.Insurance(td, td+5);
        await vietnamSattelite.FastTrack(record.flightTime, record.flightNumber);
        await vietnamSattelite.ProtectedVisa();
        await vietnamSattelite.ExpressVisa();
        await vietnamSattelite.SendForm();
        await expect(page).toHaveURL(/payment/);
        await securePaymentPage.TestModePay();
        if (env === 'tst'){
            const currencyOnSp = await securePaymentPage.CheckPrice();
            await thxPage.PaymentsCheckerDatabase(currencyOnSp);}
    });
})   

test.describe("@regression Zalozenia z zadania EE-22002", ()=>{
    for (const [key, value] of Object.entries(tstNationality)){
        test(`Sprawdzam ${key} czy zawiera zalozenia z taska EE-22002`, async ({ page }) =>
        {
            await eVisaVietnamHomePage.applyButton.click();
            await vietnamSattelite.fillPersonalDetails(record.givenName,record.surname,`${value}`, record.countryOfBirth , 1, 2, 2000,record.religion);
            await vietnamSattelite.fillAdressDetails(record.streetAddress,record.city,record.countryOfIssue,record.province,record.zipCode,record.phoneNumber,record.email);
            await vietnamSattelite.AccommodationChecker();
            await vietnamSattelite.AgencyOrgaznizationChecker();
            await vietnamSattelite.OccupationDetailsCheckerEmployed('employed');
            await vietnamSattelite.OccupationDetailsCheckerEmployed('self-employed');
            await vietnamSattelite.OccupationDetailsCheckerEmployed('student');
            await vietnamSattelite.DoYouHaveVaildIdentityCardChecker();
            await vietnamSattelite.DoYouHoldTravelInsurance('no');
            await vietnamSattelite.DoYouHoldTravelInsurance('yes');
        });
    
    };

    for (const [key, value] of Object.entries(tstOther)){
        test(`Sprawdzam ${key} czy ma ukryte nowe pola z taska EE-22002`, async ({ page }) =>
        {
            await eVisaVietnamHomePage.applyButton.click();
            await vietnamSattelite.fillPersonalDetails(record.givenName,record.surname,`${value}`, record.countryOfBirth , 1, 2, 2000,record.religion);
            await vietnamSattelite.fillAdressDetails(record.streetAddress,record.city,record.countryOfIssue,record.province,record.zipCode,record.phoneNumber,record.email);
            await vietnamSattelite.AccommodationChecker();
            await vietnamSattelite.DoYouHoldTravelInsuranceHiden();
            await vietnamSattelite.OccupationDetailsEmployedHiden();
            await vietnamSattelite.DoYouHaveVaildIdentityCardHiden();
        });
    };
})