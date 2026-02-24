import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import { clickOnNextButton, fillCurrentStep, waitForStepToBeLoaded } from '../../page/passporta/passportaForm';
import { PassportaHomePage } from '../../page/passporta/passportaHomePage';
import { PassportaDestinationPage } from '../../page/passporta/passportaDestinationPage';
import { Captcha } from '../../data/captcha';
import { loadTestData } from "../../utils/loadTestData";


let securePaymentsPage: SecurePaymentsPage;
let thanksPage: ThanksPage;
let passportaHomePage: PassportaHomePage;
let passportaDestinationPage: PassportaDestinationPage;
let captcha: Captcha;

const destinationsData = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../../data/eeDestinations.json'), 'utf-8')
);
const record = loadTestData(true);
const env = process.env.ENV;
const testType = process.env.TEST_TYPE || 'smoke';
const destinations = destinationsData[testType];

test.beforeEach(async ({ page }) => {
  securePaymentsPage = new SecurePaymentsPage(page);
  thanksPage = new ThanksPage(page);
  passportaHomePage = new PassportaHomePage(page);
  passportaDestinationPage = new PassportaDestinationPage(page);
  captcha = new Captcha(page);
  await captcha.setHeaderOnEE();
});

for (const destination of destinations) {
  test(`Test dla destynacji: ${destination}`, async ({ page }) => {
    // Kroki testu
    await page.goto('./');
    await passportaHomePage.getVisaButton.hover();
    await passportaHomePage.chooseDestination(destination);
    await passportaDestinationPage.clickOnApplyFormButton();

    await waitForStepToBeLoaded(page);
    await fillCurrentStep(page, {
        name: record.givenName,
        surname: record.surname,
        'contact-email': record.email,
        'contact-email-repeat': record.email,
        'passport-number': record.passportNumber,
        tel: record.maritalPhone,
        nationality: record.nationality
    })

    await clickOnNextButton(page)
    await expect(page).toHaveURL(/hash/);
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/passporta/);
    await waitForStepToBeLoaded(page);
    await fillCurrentStep(page, {
        name: record.givenName,
        surname: record.surname,
        'contact-email': record.email,
        'contact-email-repeat': record.email,
        'passport-number': record.passportNumber,
        tel: record.maritalPhone,
        nationality: record.nationality
    })
    if (env === 'tst') {
        await thanksPage.PaymentsCheckerDatabaseEE();
    }

    await expect(thanksPage.idStr).toBeVisible();
  })
};
