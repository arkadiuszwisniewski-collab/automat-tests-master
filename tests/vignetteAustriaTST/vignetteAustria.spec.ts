import { test, expect } from '@playwright/test';
import { VignetteHomePage } from '../../page/Vignette/vignetteHomePage';
import { VignetteForm } from '../../page/Vignette/vignettePage';
import { loadTestData } from "../../utils/loadTestData";

let vignetteForm: VignetteForm;
let vignetteHomePage: VignetteHomePage

const destination = "austria"; 
const record = loadTestData(false, destination);
const env = process.env.ENV;

test.beforeEach(async ({ page }) =>
{
    await page.goto('/');
    vignetteForm = new VignetteForm(page);
    vignetteHomePage = new VignetteHomePage(page);
    if (env === 'prod') {
        const isVisible = await vignetteHomePage.cookieButtonAccept
            .isVisible({ timeout: 10000 })
            .catch(() => false);

        if (isVisible) {
            await vignetteHomePage.cookieButtonAccept.click();
        }
    }
    await vignetteHomePage.applyButton.first().click();
});

test(`Przejscie formularza bez produktów dodatkowych`, async ({ page }) => {
    await vignetteForm.setVehicleType(record.vignetteVehicleCar);
    await vignetteForm.setDuration(record.vignetteType10days, record.vignetteDurationLong);
    await vignetteForm.setRouteToll();
    await vignetteForm.nextStepInitialize();
    await vignetteForm.fillRegistration(record.vignetteCountryRegistration, record.phoneNumber);
    await vignetteForm.nextStepInitialize();
    await vignetteForm.fillPersonalInformation(record.givenName, record.surname, record.email, record.phoneNumber)
    await vignetteForm.fillTermsCheckbox(record.vignetteCountry);
    await vignetteForm.nextStepInitialize();
    await expect(page).toHaveURL(/payment/);
    await vignetteForm.payTestMode();
    await expect(page).toHaveURL(/thank-you/);
    await vignetteForm.verifyPriceAfterPayment();
});

test(`Przejscie formularza z produktami dodatkowymi`, async ({ page }) => {
    await vignetteForm.setVehicleType(record.vignetteVehicleMoto);
    await vignetteForm.setDuration(record.vignetteType10days, record.vignetteDurationLong);
    await vignetteForm.setRouteToll();
    await vignetteForm.nextStepInitialize();
    await vignetteForm.fillRegistration(record.vignetteCountryRegistration, record.phoneNumber);
    await vignetteForm.nextStepInitialize();
    await vignetteForm.fillProducts(record.givenName, record.surname, '30', '07', '1999', '20', '05', '07', '2027');
    await vignetteForm.fillPersonalInformation(record.givenName, record.surname, record.email, record.phoneNumber)
    await vignetteForm.fillTermsCheckbox(record.vignetteCountry);
    await vignetteForm.nextStepInitialize();
    await expect(page).toHaveURL(/payment/);
    await vignetteForm.payTestMode();
    await expect(page).toHaveURL(/thank-you/);
    await vignetteForm.verifyPriceAfterPayment();
});