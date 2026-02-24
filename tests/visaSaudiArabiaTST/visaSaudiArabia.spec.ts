import { test, expect } from '@playwright/test';
import { VisaSaudiForm } from "../../page/visaSaudiArabiaPage/visaSaudiForm";
import { VisaSaudiHomePage } from "../../page/visaSaudiArabiaPage/visaSaudiHomePage";
import { SecurePaymentsPage } from "../../page/securePaymentPage/securePaymentsPage";
import { ThanksPage } from "../../page/thanksPage/thanksPage";
import { loadTestData } from "../../utils/loadTestData";

let visaSaudiForm: VisaSaudiForm
let visaSaudiHomePage: VisaSaudiHomePage;
let securePaymentsPage: SecurePaymentsPage;
let thanksPage: ThanksPage;

const destination = "saudi"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  visaSaudiForm = new VisaSaudiForm(page)
  visaSaudiHomePage = new VisaSaudiHomePage(page);
  securePaymentsPage = new SecurePaymentsPage(page);
  thanksPage = new ThanksPage(page);
  await visaSaudiHomePage.applyOnline.click();
});

  test('Przejście pozytywnej ścieżki formularza bez dodatkowych produktów', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await visaSaudiForm.FirstStep(record.email, record.email, record.givenName, record.surname, 1, 1, 2000, record.country, record.city, record.country, record.maritalStatus, record.profession, record.purposeOfStay, record.religion);
    await visaSaudiForm.Next();
    await visaSaudiForm.SecondStep(record.portOfEntry, record.passportNumber, record.countryOfIssue, td, 1, 2001, td, 2, 2030, td, td);
    await visaSaudiForm.LastStep(record.houseNumber, record.zipCode, record.city, record.country, record.phoneNumber, record.hotelName);
    await visaSaudiForm.RejectInsurance();
    await visaSaudiForm.RejectExpressProcessing();
    await visaSaudiForm.AcceptTermsAndSend();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank-you/);  
    if (env === 'tst'){
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
  })

  test('Przejście pozytywnej ścieżki formularza z wszystkim dodatkowymi produktami', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await visaSaudiForm.FirstStep(record.email, record.email, record.givenName, record.surname, 1, 1, 2000, record.country, record.city, record.nationalityFastTrack, record.maritalStatus, record.profession, record.purposeOfStay, record.religion);
    await visaSaudiForm.Next();
    await visaSaudiForm.SecondStep(record.fastTrackPortOfEntry, record.passportNumber, record.countryOfIssue, td, 1, 2001,td,  2, 2030, td, td);
    await visaSaudiForm.LastStep(record.houseNumber, record.zipCode, record.city, record.country, record.phoneNumber, record.hotelName);
    await visaSaudiForm.AddFastTrack(record.flightTime, record.flightNumber);
    await visaSaudiForm.AddInsurance(18,25)
    await visaSaudiForm.AcceptExpressProcessing();
    await visaSaudiForm.AcceptTermsAndSend();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank-you/);  
    if (env === 'tst'){
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
    })

  test('Przejście pozytywnej ścieżki formularza z wizą GCC', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await visaSaudiForm.FirstStep(record.email, record.email, record.givenName, record.surname, 1, 1, 2000, record.country, record.city, record.nationalityGcc, record.maritalStatus, record.profession, record.purposeOfStay, record.religion);
    await visaSaudiForm.AddGcc();
    await visaSaudiForm.Next();
    await visaSaudiForm.SecondStep(record.portOfEntry, record.passportNumber, record.countryOfIssue, td, 1, 2001, td, 2, 2030, td, td);
    await visaSaudiForm.LastStep(record.houseNumber, record.zipCode, record.city, record.country, record.phoneNumber, record.hotelName);
    await visaSaudiForm.AddInsurance(18,25)
    await visaSaudiForm.AcceptExpressProcessing();
    await visaSaudiForm.Next()
    await visaSaudiForm.Upload();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank-you/);
    if (env === 'tst'){
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
})


if (env === "tst"){
  test('@Saudi GCC - Utworzenie wniosku pod vmprtg z wizą GCC', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await visaSaudiForm.FirstStep(record.email, record.email, record.givenName, record.surname, 1, 1, 2000, record.country, record.city, record.nationalityGcc, record.maritalStatus, record.profession, record.purposeOfStay, record.religion);
    await visaSaudiForm.AddGcc();
    await visaSaudiForm.Next();
    await visaSaudiForm.SecondStep(record.fastTrackPortOfEntry, record.passportNumber, record.countryOfIssue, td, 1, 2001, td, 2, 2030, td, td);
    await visaSaudiForm.LastStep(record.houseNumber, record.zipCode, record.city, record.country, record.phoneNumber, record.hotelName);
    await visaSaudiForm.AddInsurance(18,25)
    await visaSaudiForm.AcceptExpressProcessing();
    await visaSaudiForm.Next()
    await visaSaudiForm.Upload();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
  );

  test('@Saudi FT - Utworzenie wniosku pod vmprtg z FastTrackiem', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await visaSaudiForm.FirstStep(record.email, record.email, record.givenName, record.surname, 1, 1, 2000, record.country, record.city, record.nationalityFastTrack, record.maritalStatus, record.profession, record.purposeOfStay, record.religion);
    await visaSaudiForm.Next();
    await visaSaudiForm.SecondStep(record.fastTrackPortOfEntry, record.passportNumber, record.countryOfIssue, td, 1, 2001,td, 2, 2030, td, td);
    await visaSaudiForm.LastStep(record.houseNumber, record.zipCode, record.city, record.country, record.phoneNumber, record.hotelName);
    await visaSaudiForm.AddFastTrack(record.flightTime, record.flightNumber);
    await visaSaudiForm.AddInsurance(18,25)
    await visaSaudiForm.AcceptExpressProcessing();
    await visaSaudiForm.AcceptTermsAndSend();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);
    await thanksPage.uploadEE();}
  );
}