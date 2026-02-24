import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import { clickOnNextButton, fillCurrentStep, waitForStepToBeLoaded } from '../../page/evisaExpress/evisaExpressForm';
import { EvisaExpressHomePage } from '../../page/evisaExpress/evisaExpressHomePage';
import { EvisaExpressDestinationPage } from '../../page/evisaExpress/evisaExpressDestinationPage';
import { Captcha } from '../../data/captcha';
import { loadTestData } from "../../utils/loadTestData";


let securePaymentsPage: SecurePaymentsPage;
let thanksPage: ThanksPage;
let evisaExpressHomePage: EvisaExpressHomePage;
let evisaExpressDestinationPage: EvisaExpressDestinationPage;
let captcha: Captcha;

const destinationsData = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../../data/eeDestinations.json'), 'utf-8')
);
const env = process.env.ENV;
const testType = process.env.TEST_TYPE || 'smoke';
const destinations = destinationsData[testType];
const record = loadTestData(true);

test.beforeEach(async ({ page }) => {
  securePaymentsPage = new SecurePaymentsPage(page);
  thanksPage = new ThanksPage(page);
  evisaExpressHomePage = new EvisaExpressHomePage(page);
  evisaExpressDestinationPage = new EvisaExpressDestinationPage(page);
  captcha = new Captcha(page);
  await captcha.setHeaderOnEE();
});

for (const destination of destinations) {
    test(`Test dla destynacji: ${destination}`, async ({ page }) => {
      // Kroki testu
      await page.goto('./');
      await evisaExpressHomePage.getVisaButton.click();
      await evisaExpressHomePage.chooseDestination(destination);
      if (env === 'prod') {
        await evisaExpressDestinationPage.acceptCookies();
      }
      await evisaExpressDestinationPage.clickOnApplyFormButton();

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
      if (env === 'prod') {
        await captcha.AcceptCaptcha();
      }
      await clickOnNextButton(page)
      await expect(page).toHaveURL(/hash/);
      await securePaymentsPage.TestModePay();
      await expect(page).toHaveURL(/e-visa-express/);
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

      await expect(thanksPage.thirdStepInfo).toBeVisible();
    })
};
