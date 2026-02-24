import { test, expect } from '@playwright/test';
import { EtaAustraliaForm } from '../../page/etaAustraliaOnlinePage/etaAustraliaForm';
import { EtaAustraliaHomePage } from '../../page/etaAustraliaOnlinePage/etaAustraliaHomePage';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import { loadTestData } from "../../utils/loadTestData";

let etaAustraliaForm: EtaAustraliaForm
let etaAustraliaHomePage: EtaAustraliaHomePage;
let securePaymentsPage: SecurePaymentsPage;
let thanksPage: ThanksPage;

const destination = "australia"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  etaAustraliaForm = new EtaAustraliaForm(page)
  etaAustraliaHomePage = new EtaAustraliaHomePage(page);
  thanksPage = new ThanksPage(page);
  securePaymentsPage = new SecurePaymentsPage(page);
  await etaAustraliaHomePage.applyForEtaVisa.click();
});

test('Przejście podstawowej ścieżki formularza bez dodatkowych produktów', async ({ page }) => {    
  var currentTime = new Date();
  var td = Number(currentTime.getDate());
  await page.waitForLoadState('domcontentloaded');
  await etaAustraliaForm.TravelDetails(record.typeOfVisaBusiness, record.nationality, record.fastTrackPortOfEntry);
  await etaAustraliaForm.PersonalDetails(record.givenName, record.surname, record.email, record.email, 1, 1, 2000,  record.countryOfBirth, record.city, record.maritalStatus);
  await etaAustraliaForm.PassportDetails(record.passportNumber, record.countryOfIssue,  td, 3, 2001, td, 3, 2030);
  await etaAustraliaForm.ContactDetails(record.streetAddress, record.houseNumber, record.apartmentNumber, record.zipCode, record.city, record.province, record.nationality, record.phoneNumber);
  await etaAustraliaForm.BackgroundQuestions();
  await etaAustraliaForm.LastAdditionalQuestionsWithoutProducts();
  await etaAustraliaForm.AcceptConsentsAndSend();
  const currencyOnSp = await securePaymentsPage.CheckPrice();
  await securePaymentsPage.TestModePay();
  await expect(page).toHaveURL(/thank-you/);
  if (env === 'tst'){
  await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
});

test('Przejście ścieżki formularza z uwzględnieniem wszystkich dodatkowych produktów', async ({ page }) => {
  var currentTime = new Date();
  var td = Number(currentTime.getDate());
  await page.waitForLoadState('domcontentloaded');
  await etaAustraliaForm.TravelDetails(record.typeOfVisaBusiness, record.nationality, record.fastTrackPortOfEntry);
  await etaAustraliaForm.PersonalDetails(record.givenName, record.surname, record.email, record.email, 1, 1, 2000, record.countryOfBirth, record.city, record.maritalStatus);
  await etaAustraliaForm.PassportDetails(record.passportNumber, record.countryOfIssue,  td, 3, 2001, td, 3, 2030);
  await etaAustraliaForm.ContactDetails(record.streetAddress, record.houseNumber, record.apartmentNumber, record.zipCode, record.city, record.province, record.nationality, record.phoneNumber);
  await etaAustraliaForm.BackgroundQuestions();
  await etaAustraliaForm.AddDenial();
  await etaAustraliaForm.AddInsurance();
  await etaAustraliaForm.AddFastTrack(record.flightTime, record.flightNumber);
  await etaAustraliaForm.AddExpress();
  await etaAustraliaForm.AcceptConsentsAndSend();
  const currencyOnSp = await securePaymentsPage.CheckPrice();
  await securePaymentsPage.TestModePay();
  await expect(page).toHaveURL(/thank-you/);
  if (env === 'tst'){
  await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
})

if (env === 'tst'){
  test('@VMA Przejście ściezki formularza do Visa Maker Australia ', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await page.waitForLoadState('domcontentloaded');
    await etaAustraliaForm.TravelDetails(record.typeOfVisaBusiness, record.nationality, record.fastTrackPortOfEntry);
    await etaAustraliaForm.PersonalDetails(record.givenName, record.surname, record.email, record.email, 1, 1, 2000, record.countryOfBirth, record.city, record.maritalStatus);
    await etaAustraliaForm.PassportDetails(record.passportNumber, record.countryOfIssue,  td, 3, 2001, td, 3, 2030);
    await etaAustraliaForm.ContactDetails(record.streetAddress, record.houseNumber, record.apartmentNumber, record.zipCode, record.city, record.province, record.nationality, record.phoneNumber);
    await etaAustraliaForm.BackgroundQuestions();
    await etaAustraliaForm.LastAdditionalQuestionsWithoutProducts();
    await etaAustraliaForm.AcceptConsentsAndSend();
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank-you/);
    if (env === 'tst'){
      await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
  })
}