import { expect, test } from '@playwright/test';
import { TanzanianVisaHomePage } from '../../page/tanzaniaVisaPage/tanzaniaVisaHomePage';
import { TanzanianVisaForm } from '../../page/tanzaniaVisaPage/tanzaniaVisaForm';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import { loadTestData } from "../../utils/loadTestData";

let tanzanianVisaHomePage: TanzanianVisaHomePage;
let tanzanianVisaForm: TanzanianVisaForm;
let securePaymentPage: SecurePaymentsPage;
let thxPage: ThanksPage;

const destination = "tanzania"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    tanzanianVisaHomePage = new TanzanianVisaHomePage(page);
    tanzanianVisaForm = new TanzanianVisaForm(page);
    securePaymentPage = new SecurePaymentsPage(page);
    thxPage = new ThanksPage(page);
});

test('Complete Tanzania Visa Form without products', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await tanzanianVisaHomePage.applyButton.click();
    await tanzanianVisaForm.fillPersonalDetails(record.email, record.givenName, record.surname, 28, 1, 1999, record.nationality, record.city, record.nationality, record.maritalStatus);
    await tanzanianVisaForm.fillTravelDetails(record.typeOfVisaBusiness);
    await tanzanianVisaForm.fillPassportDetails(record.passportNumber, record.country, record.passportIssuingAuthority, td, 1, 2020, td, 1, 2030);
    await tanzanianVisaForm.fillContactDetails(record.streetAddress, record.city, record.country, record.phoneNumber);
    await tanzanianVisaForm.finalizeForm(record.occupation, record.portOfArrival, record.duration, record.hotelName, record.nationality);
    await tanzanianVisaForm.denyProducts();
    await tanzanianVisaForm.finishApplication();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentPage.CheckPrice();
    await securePaymentPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    if (env === 'tst'){
    await thxPage.PaymentsCheckerDatabase(currencyOnSp);}
  });

test('Complete Tanzania Visa Form with products', async ({page}) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await tanzanianVisaHomePage.applyButton.click();
    await tanzanianVisaForm.fillPersonalDetails(record.email, record.givenName, record.surname,28, 1, 1999, record.nationality, record.city, record.nationality, record.maritalStatus);
    await tanzanianVisaForm.fillTravelDetails(record.typeOfVisaBusiness);
    await tanzanianVisaForm.fillPassportDetails(record.passportNumber, record.country, record.passportIssuingAuthority, td, 1, 2020, td, 1, 2030);
    await tanzanianVisaForm.fillContactDetails(record.streetAddress, record.city, record.country, record.phoneNumber);
    await tanzanianVisaForm.finalizeForm(record.occupation, record.portOfArrival, record.duration, record.hotelName, record.nationality);
    await tanzanianVisaForm.acceptInsurance(15,25);
    await tanzanianVisaForm.acceptDenial();
    await tanzanianVisaForm.finishApplication();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentPage.CheckPrice();
    await securePaymentPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    if (env === 'tst'){
        await thxPage.PaymentsCheckerDatabase(currencyOnSp);}
});