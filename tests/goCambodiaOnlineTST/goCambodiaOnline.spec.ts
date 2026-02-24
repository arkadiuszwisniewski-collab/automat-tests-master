import { test, expect } from '@playwright/test';
import { GoCambodiaOnlineHomePage } from '../../page/goCambodiaOnlinePage/goCambodiaOnlineHomePage';
import { GoCambodiaOnlineFormPage } from '../../page/goCambodiaOnlinePage/goCambodiaOnlineFormPage';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import { loadTestData } from "../../utils/loadTestData";

let goCambodiaOnlineHomePage: GoCambodiaOnlineHomePage;
let goCambodiaOnlineFormPage: GoCambodiaOnlineFormPage;
let securePaymentPage: SecurePaymentsPage;
let thxPage: ThanksPage;

const destination = "cambodia"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach(async({page}) => {
    await page.goto("/");

    goCambodiaOnlineHomePage = new GoCambodiaOnlineHomePage(page);
    goCambodiaOnlineFormPage = new GoCambodiaOnlineFormPage(page);
    securePaymentPage = new SecurePaymentsPage(page);
    thxPage = new ThanksPage(page);

    await goCambodiaOnlineHomePage.applyForEvisaButton.click();
    await expect(goCambodiaOnlineFormPage.formClass).toBeVisible();
});

test('Fill in form without additional products.', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await goCambodiaOnlineFormPage.fillInPersonalDetails(record.givenName, record.surname, record.email, 1, 1, 2000, record.countryOfBirth);
    await goCambodiaOnlineFormPage.fillInTerms();
    await goCambodiaOnlineFormPage.clickNextButton();
    await goCambodiaOnlineFormPage.fillInBasicInfo(record.nationality, record.typeOfVisaBusiness, record.purposeOfStay, 20, record.portOfArrival);
    await goCambodiaOnlineFormPage.fillInPassportDetails(record.passportNumber, record.nationality, td, 1, 2010, td, 1, 2040);
    await goCambodiaOnlineFormPage.fillInAddressInfo(record.streetAddress, record.apartmentNumber, record.houseNumber, record.zipCode, record.city, record.country, record.phoneNumber);
    await goCambodiaOnlineFormPage.checkNoAdditionalProductsInfo();
    await goCambodiaOnlineFormPage.clickApplyButton();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentPage.CheckPrice();
    await securePaymentPage.TestModePay();
    await expect(page).toHaveURL(/thank-you/);
    if (env === 'tst') {
        await thxPage.PaymentsCheckerDatabase(currencyOnSp);
    }
});

test('Fill in form with all additional products.', async ({ page }) => {
    var currentTime = new Date();
    var today = Number(currentTime.getDate());
    await goCambodiaOnlineFormPage.fillInPersonalDetails(record.givenName, record.surname, record.email, 1, 1, 2000, record.countryOfBirth);
    await goCambodiaOnlineFormPage.fillInTerms();
    await goCambodiaOnlineFormPage.clickNextButton();
    await goCambodiaOnlineFormPage.fillInBasicInfo(record.nationality, record.typeOfVisaBusiness, record.purposeOfStay, 20, record.portOfArrival);
    await goCambodiaOnlineFormPage.fillInPassportDetails(record.passportNumber, record.nationality, 1, 1, 2010, 1, 1, 2040);
    await goCambodiaOnlineFormPage.fillInAddressInfo(record.streetAddress, record.apartmentNumber, record.houseNumber, record.zipCode, record.city, record.country, record.phoneNumber);
    await goCambodiaOnlineFormPage.addInsurance(10, 13);
    await goCambodiaOnlineFormPage.addFastTrack(record.flightTime, record.flightNumber);
    await goCambodiaOnlineFormPage.addDenialProtcetion();
    await goCambodiaOnlineFormPage.clickApplyButton();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentPage.CheckPrice();
    await securePaymentPage.TestModePay();
    await expect(page).toHaveURL(/thank-you/);
    if (env === 'tst') {
         await thxPage.PaymentsCheckerDatabase(currencyOnSp);
    }
});