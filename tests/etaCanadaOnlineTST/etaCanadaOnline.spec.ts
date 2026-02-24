import { test, expect } from '@playwright/test';
import { EtacanadaonlineForm } from '../../page/etaCanadaOnlinePage/etaCanadaOnlineForm';
import { EtacanadaonlineHomePage } from '../../page/etaCanadaOnlinePage/etaCanadaOnlineHomePage';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import { loadTestData } from "../../utils/loadTestData";

let etacanadaonlineForm: EtacanadaonlineForm;
let etacanadaonlineHomePage: EtacanadaonlineHomePage;
let securePayment: SecurePaymentsPage;
let thanksPage: ThanksPage;

const destination = "canada"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach( async ({ page }) => {
  await page.goto('/');
  etacanadaonlineForm = new EtacanadaonlineForm(page);
  etacanadaonlineHomePage = new EtacanadaonlineHomePage(page);
  securePayment = new SecurePaymentsPage(page);
  thanksPage = new ThanksPage(page);
  await etacanadaonlineHomePage.applyButton.click();
});

test('Przejście podstawowej ściezki formularza bez dodatkowych produktów', async ({ page }) => {
  await etacanadaonlineForm.TravelDetails(record.typeOfVisaBusiness, record.portOfArrival);
  await etacanadaonlineForm.PersonalDetails(record.givenName,record.surname,record.email,record.email, 1, 1, 2000,record.countryOfBirth, record.placeOfBirth,record.maritalStatus);
  await etacanadaonlineForm.ContactDetails(record.streetAddress, record.houseNumber,record.apartmentNumber,record.zipCode,record.city,record.country,record.phoneNumber);
  await etacanadaonlineForm.PassportDetails(record.passportNumber,record.nationality, 1, 1 , 2010, 2, 1,2030);
  await etacanadaonlineForm.EmploymentAndChildInformation(record.occupation);
  await etacanadaonlineForm.BackgroundQuestions();
  await etacanadaonlineForm.DoNotChooseAdditionalProcducts();
  await etacanadaonlineForm.AcceptAllTerms();
  await etacanadaonlineForm.ClickSubmitButton();
  await expect(page).toHaveURL(/hash/);
  const currencyOnSp = await securePayment.CheckPrice();
  await securePayment.TestModePay();
  await expect(page).toHaveURL(/thank-you/);
  if (env === 'tst'){
  await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
});



test('Przejście formularza z wszystkimi dodatkowymi produktami', async ({ page }) => {
  await etacanadaonlineForm.TravelDetails(record.typeOfVisaBusiness, record.portOfArrival);
  await etacanadaonlineForm.PersonalDetails(record.givenName,record.surname,record.email,record.email, 1, 1, 2000,record.countryOfBirth, record.placeOfBirth,record.maritalStatus);
  await etacanadaonlineForm.ContactDetails(record.streetAddress, record.houseNumber,record.apartmentNumber,record.zipCode,record.city,record.nationality,record.phoneNumber);
  await etacanadaonlineForm.PassportDetails(record.passportNumber,record.nationality, 1, 1 , 2010, 2, 1,2030);
  await etacanadaonlineForm.EmploymentAndChildInformation(record.occupation);
  await etacanadaonlineForm.BackgroundQuestions();
  await etacanadaonlineForm.AddInsurance();
  // await etacanadaonlineForm.AddFastTrack(record.flightTime, record.flightNumber); //chwilowy brak fast tracka na canada
  await etacanadaonlineForm.AddDenialProtection();
  await etacanadaonlineForm.AddExpressProcessing();
  await etacanadaonlineForm.AcceptAllTerms();
  await etacanadaonlineForm.ClickSubmitButton();
  await expect(page).toHaveURL(/hash/);
  const currencyOnSp = await securePayment.CheckPrice();
  await securePayment.TestModePay();
  await expect(page).toHaveURL(/thank-you/);
  if (env === 'tst'){
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
});
