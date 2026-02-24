import { test, expect } from '@playwright/test';
import { OmanEvisaForm } from '../../page/omanEvisaPage/omanEvisaForm';
import { OmanEvisaHomePage } from '../../page/omanEvisaPage/omanEvisaHomePage';
import { SecurePaymentsPage } from "../../page/securePaymentPage/securePaymentsPage";
import { ThanksPage } from "../../page/thanksPage/thanksPage";
import { Captcha } from '../../data/captcha';
import { loadTestData } from "../../utils/loadTestData";

let omanEvisaForm: OmanEvisaForm
let omanEvisaHomePage: OmanEvisaHomePage;
let securePaymentsPage: SecurePaymentsPage;
let thanksPage: ThanksPage;
let captcha: Captcha;

const destination = "oman"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  captcha = new Captcha(page);
  await captcha.Captcha();
  omanEvisaForm = new OmanEvisaForm(page);
  omanEvisaHomePage = new OmanEvisaHomePage(page);
  securePaymentsPage = new SecurePaymentsPage(page);
  thanksPage = new ThanksPage(page);
  await omanEvisaHomePage.applyOnline.click();
});

test('Przejście pozytywnej ścieżki formularza bez dodatkowych produktów', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await omanEvisaForm.FirstStep(record.givenName, record.surname, record.maritalStatus , 28, 1, 1998, record.countryOfBirth, record.nationality, record.motherName, record.placeOfBirth, record.email, record.portOfEntry, record.typeOfVisa);
    await captcha.AcceptCaptcha();
    await omanEvisaForm.SecondStep(record.passportNumber, record.countryOfIssue, td, 2, 2000,td, 2, 2030);
    await omanEvisaForm.ContactDetails(record.streetAddress, record.city, record.country, record.phoneNumber);
    await omanEvisaForm.LastAdditionalQuestionsWithoutProducts();
    await omanEvisaForm.Send();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    if (env === "tst"){
      await thanksPage.PaymentsCheckerDatabase(currencyOnSp);
    }
  }
);

test('Przejście pozytywnej ścieżki formularza z wszystkimi produktami', async ({ page }) => {
  var currentTime = new Date();
  var td = Number(currentTime.getDate());
  await expect(page).toHaveURL(/book-an-eta/);
  await omanEvisaForm.FirstStep(record.givenName, record.surname, record.maritalStatus , 28, 1, 1998, record.countryOfBirth, record.nationality, record.motherName, record.placeOfBirth, record.email, record.fastTrackPortOfEntry, record.typeOfVisa);
  await captcha.AcceptCaptcha();
  await omanEvisaForm.SecondStep(record.passportNumber, record.countryOfIssue, td, 2, 2000,td, 2, 2030);
  await omanEvisaForm.ContactDetails(record.streetAddress, record.city, record.country, record.phoneNumber);
  await omanEvisaForm.AddInsurance(21,26);
  await omanEvisaForm.AddFastTrack(record.flightTime, record.flightNumber);
  await omanEvisaForm.AddDenial();
  await omanEvisaForm.Send();
  await expect(page).toHaveURL(/secure/);
  const currencyOnSp = await securePaymentsPage.CheckPrice();
  await securePaymentsPage.TestModePay();
  await expect(page).toHaveURL(/thank/);
  if (env === "tst"){
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);
  }
});

test('Przejście pozytywnej ścieżki formularza z wizą GCC z uploadem zdjęć na satelitce', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await omanEvisaForm.FirstStep(record.givenName, record.surname, record.maritalStatus, 28, 1, 1998, record.countryOfBirth, record.nationalityGcc, record.motherName, record.placeOfBirth, record.email, record.portOfEntry, record.typeOfVisa);
    await omanEvisaForm.gccYes.click();
    await captcha.AcceptCaptcha();
    await omanEvisaForm.SecondStep(record.passportNumber, record.countryOfIssue, td, 2, 2000,td, 2, 2030);
    await omanEvisaForm.ContactDetails(record.streetAddress, record.city, record.country, record.phoneNumber);
    await omanEvisaForm.AddInsurance(21,26);
    await omanEvisaForm.AddDenial();
    await omanEvisaForm.Upload();
    await omanEvisaForm.Send();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    if (env === "tst"){
      await thanksPage.PaymentsCheckerDatabase(currencyOnSp);
  }
});

if (env === "tst"){
  test('@Oman FT - Utworzenie wniosku pod vmprtg z FastTrackiem', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await omanEvisaForm.FirstStep(record.givenName, record.surname, record.maritalStatus , 28, 1, 1998, record.countryOfBirth, record.nationality, record.motherName, record.placeOfBirth, record.email, record.fastTrackPortOfEntry, record.typeOfVisa);
    await captcha.AcceptCaptcha();
    await omanEvisaForm.SecondStep(record.passportNumber, record.countryOfIssue, td, 2, 2000,td, 2, 2030);
    await omanEvisaForm.ContactDetails(record.streetAddress, record.city, record.country, record.phoneNumber);
    await omanEvisaForm.AddInsurance(21,26);
    await omanEvisaForm.AddFastTrack(record.flightTime, record.flightNumber);
    await omanEvisaForm.AddDenial();
    await omanEvisaForm.Send();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);
    await thanksPage.uploadEE();}
  );

  test('@Oman GCC - Utworzenie wniosku pod vmprtg z wizą GCC', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await omanEvisaForm.FirstStep(record.givenName, record.surname, record.maritalStatus, 28, 1, 1998, record.countryOfBirth, record.nationalityGcc, record.motherName, record.placeOfBirth, record.email, record.portOfEntry, record.typeOfVisa);
    await omanEvisaForm.gccYes.click();
    await captcha.AcceptCaptcha();
    await omanEvisaForm.SecondStep(record.passportNumber, record.countryOfIssue, td, 2, 2000,td, 2, 2030);
    await omanEvisaForm.ContactDetails(record.streetAddress, record.city, record.country, record.phoneNumber);
    await omanEvisaForm.AddInsurance(21,26);
    await omanEvisaForm.AddDenial();
    await omanEvisaForm.Upload();
    await omanEvisaForm.Send();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
  );

  test('@Oman both Utworzenie wniosku pod vmprtg z wizą GCC z FastTrackiem', async ({ page }) => {
    var currentTime = new Date();
    var td = Number(currentTime.getDate());
    await expect(page).toHaveURL(/book-an-eta/);
    await omanEvisaForm.FirstStep(record.givenName, record.surname, record.maritalStatus, 28, 1, 1998, record.countryOfBirth, record.nationalityGcc, record.motherName, record.placeOfBirth, record.email, record.fastTrackPortOfEntry, record.typeOfVisa);
    await omanEvisaForm.gccYes.click();
    await captcha.AcceptCaptcha();
    await omanEvisaForm.SecondStep(record.passportNumber, record.countryOfIssue, td, 2, 2000,td, 2, 2030);
    await omanEvisaForm.ContactDetails(record.streetAddress, record.city, record.country, record.phoneNumber);
    await omanEvisaForm.AddInsurance(21,26);
    await omanEvisaForm.AddFastTrack(record.flightTime, record.flightNumber);
    await omanEvisaForm.AddDenial();
    await omanEvisaForm.Upload();
    await omanEvisaForm.Send();
    await expect(page).toHaveURL(/secure/);
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await securePaymentsPage.TestModePay();
    await expect(page).toHaveURL(/thank/);
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
  );
}