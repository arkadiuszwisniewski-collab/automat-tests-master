import { test, expect } from '@playwright/test';
import { SecurePaymentsPage } from '../../page/securePaymentPage/securePaymentsPage';
import { ThanksPage } from '../../page/thanksPage/thanksPage';
import { EvisaKenyaHomePage } from '../../page/eVisaKenyaPage/eVisaKenyaHomePage';
import { EvisaKenyaPageForm } from '../../page/eVisaKenyaPage/eVisaKenyaForm';
import { loadTestData } from "../../utils/loadTestData";

let evisaKenyaPage: EvisaKenyaPageForm;
let evisaKenyaHomePage: EvisaKenyaHomePage
let securePaymentsPage: SecurePaymentsPage;
let thanksPage: ThanksPage;

const destination = "kenya"; 
const record = loadTestData(true, destination);
const env = process.env.ENV;

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    evisaKenyaPage = new EvisaKenyaPageForm(page);
    evisaKenyaHomePage = new EvisaKenyaHomePage(page);
    securePaymentsPage = new SecurePaymentsPage(page);
    thanksPage = new ThanksPage(page);
    await evisaKenyaHomePage.applyButton.click();
    await expect(page).toHaveURL(/book-an-eta/);
});



test(`Przejscie formularza bez produktów dodatkowych`, async ({ page }) => {
    await evisaKenyaPage.BasicInfo(record.givenName, record.surname, record.email, record.email, 1, 1, 2000);
    await evisaKenyaPage.PersonalDetails(record.country, record.city, record.maritalStatus, record.maritalName, record.maritalPhone, record.profession);
    await evisaKenyaPage.Terms();
    await evisaKenyaPage.TravelDetails(record.typeOfVisaBusiness, record.country, record.portOfArrival,25,30);
    await evisaKenyaPage.PassportDetails(record.passportNumber, record.country, record.issuingAuthority, 5, 1, 2024, 5, 1, 2040);
    await evisaKenyaPage.ApplicantResidence(record.streetAddress,record.city,record.country,record.province,record.zipCode,record.phoneNumber);
    await evisaKenyaPage.FamilyDetails(record.fatherName, record.motherName);
    await evisaKenyaPage.AdditionalDetails(record.accommodation,record.duration);
    await evisaKenyaPage.CustomsDeclaration();
    await evisaKenyaPage.HealthDeclaration();
    await evisaKenyaPage.DenialProducts();
    await evisaKenyaPage.ApplyButton(20);
    await expect(page).toHaveURL(/hash/);
    await securePaymentsPage.TestModePay();
    if (env === 'tst'){
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp)};
});


test(`Przejscie formularza z produktami dodatkowymi`, async ({ page }) => {
    await evisaKenyaPage.BasicInfo(record.givenName, record.surname, record.email, record.email, 1, 1, 2000);
    await evisaKenyaPage.PersonalDetails(record.country, record.city, record.maritalStatus, record.maritalName,record.maritalPhone,record.profession);
    await evisaKenyaPage.Terms();
    await evisaKenyaPage.TravelDetails(record.typeOfVisaBusiness, record.country, record.portOfArrival, 25, 30);
    await evisaKenyaPage.PassportDetails(record.passportNumber, record.country, record.issuingAuthority, 5, 1, 2024, 5, 1, 2040);
    await evisaKenyaPage.ApplicantResidence(record.streetAddress,record.city,record.country,record.province,record.zipCode,record.phoneNumber);
    await evisaKenyaPage.FamilyDetails(record.fatherName, record.motherName);
    await evisaKenyaPage.AdditionalDetails(record.accommodation,record.duration);
    await evisaKenyaPage.CustomsDeclaration();
    await evisaKenyaPage.HealthDeclaration();
    await evisaKenyaPage.AcceptProducts(10, 20, record.flightTime, record.flightNumber);
    await evisaKenyaPage.ApplyButton(20);
    await expect(page).toHaveURL(/hash/);
    await securePaymentsPage.TestModePay();
    if (env === 'tst'){
    const currencyOnSp = await securePaymentsPage.CheckPrice();
    await thanksPage.PaymentsCheckerDatabase(currencyOnSp)};
});

