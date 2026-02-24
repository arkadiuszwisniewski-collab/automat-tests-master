import { test } from '@playwright/test';
import { SecurePaymentsPage } from "../../page/securePaymentPage/securePaymentsPage";
import { ThanksPage } from "../../page/thanksPage/thanksPage";
import { VisaForTurkeyForm } from '../../page/visaForTurkeyPage/visaForTurkeyForm';
import { VisaForTurkeyHomePage } from '../../page/visaForTurkeyPage/visaForTurkeyHomePage';
import { loadTestData } from "../../utils/loadTestData";

let visaForTurkeyForm: VisaForTurkeyForm
let visaForTurkeyHomePage: VisaForTurkeyHomePage;
let securePaymentsPage: SecurePaymentsPage;
let thanksPage: ThanksPage;

 const destination = "turkey"; 
const record = loadTestData(true, destination);

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  visaForTurkeyForm = new VisaForTurkeyForm(page)
  visaForTurkeyHomePage = new VisaForTurkeyHomePage(page);
  securePaymentsPage = new SecurePaymentsPage(page);
  thanksPage = new ThanksPage(page);
});

test('Wypełnienie formularza Turcja', async ({ page }) => {
  await visaForTurkeyHomePage.applyOnline.click();
  await visaForTurkeyForm.nationalityAndPurposeOfTravelDetails(record.nationality);
  await visaForTurkeyForm.NextButton(false);
  await visaForTurkeyForm.ContactInformations(record.email,record.phoneNumber);
  await visaForTurkeyForm.NextButton(false);
  await visaForTurkeyForm.ApplicantDetails(record.givenName, record.surname);
  await visaForTurkeyForm.NextButton(false);
  await visaForTurkeyForm.AddPassportDataLater();
  await visaForTurkeyForm.NextButton(false);
  await visaForTurkeyForm.NextButton(false);
  await visaForTurkeyForm.AddProductAndTerms();
  await visaForTurkeyForm.NextButton(false);

  //nasłuchiwanie na nową kartę z sp
  const [paymentPage] = await Promise.all([
    visaForTurkeyForm.page.context().waitForEvent("page"), 
    visaForTurkeyForm.NextButton(true)                    
  ]);

  const securePaymentsPage = new SecurePaymentsPage(paymentPage);
  await paymentPage.waitForLoadState();
  await securePaymentsPage.TestModePay();
  //czekanie aż karta z SP się zamknie
  while (!paymentPage.isClosed()) {
    await new Promise(r => setTimeout(r, 200));
  }

  await visaForTurkeyForm.expectActionNeedeFrameVisible();
});
