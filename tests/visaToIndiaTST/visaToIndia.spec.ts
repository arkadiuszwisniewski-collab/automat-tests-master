import { test, expect } from '@playwright/test';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import { VisaToIndiaForm } from '../../page/visaToIndiaPage/visaToIndiaFrom';
import { VisaToIndiaHomePage } from '../../page/visaToIndiaPage/visaToIndiaHomePage';
import { loadTestData } from "../../utils/loadTestData";


let visaToIndiaForm: VisaToIndiaForm;
let visaToIndiaHomePage: VisaToIndiaHomePage;
let securePayment: SecurePaymentsPage;
let thanksPage: ThanksPage;

const destination = "india"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach( async ({ page }) => {
  await page.goto('./');
  visaToIndiaForm = new VisaToIndiaForm(page);
  visaToIndiaHomePage = new VisaToIndiaHomePage(page);
  securePayment = new SecurePaymentsPage(page);
  thanksPage = new ThanksPage(page);
  await visaToIndiaHomePage.applyButton.click();
});

test('Przejscie formularza bez produktów dodatkowych', async ({ page }) => {
  await page.waitForLoadState('networkidle');
  await visaToIndiaForm.FirstPage(record.country, record.typeOfVisaBusiness, record.email, record.email, 1, 1, 2000, record.givenName, record.surname,record.country, record.city);
  await visaToIndiaForm.BasicInfo(record.portOfArrival, 7, record.religion, record.education);
  await visaToIndiaForm.PassportDetails(record.passportNumber,record.country, 5, 1, 2024, 5, 1, 2040);
  await visaToIndiaForm.ApplicantsAddressDetails(record.streetAddress, record.city, record.country, record.province, record.zipCode, record.phoneNumber);
  await visaToIndiaForm.FatherAndMotherDetails(record.fatherName, record.country, record.city, record.country, record.motherName, record.country, record.city, record.country);
  await visaToIndiaForm.MaritalStatusAndOccupation(record.maritalStatus, record.maritalName, record.country, record.city, record.country, record.employmentInformation,record.occupationDetails, record.employerName, record.addressOccupation);
  await visaToIndiaForm.AccomodationsAndDetailsContact(record.name, record.streetAddress, record.phoneNumber, record.name, record.streetAddress, record.phoneNumber);
  await visaToIndiaForm.HomelandCompanyData(record.companyName, record.companyAddress, record.phoneNumber, record.webCompany, record.typeProductCompany);
  await visaToIndiaForm.DenialProducts();
  await visaToIndiaForm.Submit();
  await expect(page).toHaveURL(/secure/);
  await securePayment.TestModePay();
  const currencyOnSp = await securePayment.CheckPrice();
  if (env === 'tst'){
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
})

test('Przejscie formularza z produktami dodatkowymi', async ({ page }) => {
  await page.waitForLoadState('networkidle');
  await visaToIndiaForm.FirstPage(record.country, record.typeOfVisaBusiness, record.email, record.email, 1, 1, 2000, record.givenName, record.surname,record.country, record.city);
  await visaToIndiaForm.BasicInfo(record.portOfArrival, 7, record.religion, record.education);
  await visaToIndiaForm.PassportDetails(record.passportNumber,record.country, 5, 1, 2024, 5, 1, 2040);
  await visaToIndiaForm.ApplicantsAddressDetails(record.streetAddress, record.city, record.country, record.province, record.zipCode, record.phoneNumber);
  await visaToIndiaForm.FatherAndMotherDetails(record.fatherName, record.country, record.city, record.country, record.motherName, record.country, record.city, record.country);
  await visaToIndiaForm.MaritalStatusAndOccupation(record.maritalStatus, record.maritalName, record.country, record.city, record.country, record.employmentInformation,record.occupationDetails, record.employerName, record.addressOccupation);
  await visaToIndiaForm.AccomodationsAndDetailsContact(record.name, record.streetAddress, record.phoneNumber, record.name, record.streetAddress, record.phoneNumber);
  await visaToIndiaForm.HomelandCompanyData(record.companyName, record.companyAddress, record.phoneNumber, record.webCompany, record.typeProductCompany);
  await visaToIndiaForm.AcceptInsurance(20, 24);
  await visaToIndiaForm.AcceptFastTrack(record.flightTime, record.flightNumber);
  await visaToIndiaForm.AcceptDenialProtection();
  await visaToIndiaForm.AcceptExpressProcessing();
  await visaToIndiaForm.Submit();
  await expect(page).toHaveURL(/secure/);
  await securePayment.TestModePay();
  const currencyOnSp = await securePayment.CheckPrice();
    if (env === 'tst'){
  await thanksPage.PaymentsCheckerDatabase(currencyOnSp);}
});