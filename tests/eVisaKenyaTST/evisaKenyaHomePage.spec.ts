import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import { EvisaKenyaHomePage } from '../../page/eVisaKenyaPage/eVisaKenyaHomePage';
import { Captcha } from '../../data/captcha';

let evisaKenyaHomePage: EvisaKenyaHomePage
let captcha: Captcha;

const records = parse(fs.readFileSync(path.join('../automat-tests/data', 'contactForm.csv')), {
  columns: true,
  skip_empty_lines: true
});

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    captcha = new Captcha(page);
    await captcha.Captcha();
    evisaKenyaHomePage = new EvisaKenyaHomePage(page);
});

for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego z prawidłowymi danymi', async ({ page }) => {
      await captcha.AcceptCaptcha();
      await evisaKenyaHomePage.sendMessage(record.contactName, record.contactEmail, record.contactMessage);
      await page.waitForResponse(response =>
      response.url().includes('/contact.php') && response.status() === 200)
      await expect(evisaKenyaHomePage.submit).toHaveClass(/sent/);
    });
  };

for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego z plusem w mailu', async ({ page }) => {
      await captcha.AcceptCaptcha();
      await evisaKenyaHomePage.sendMessage(record.contactName, record.contactEmailPlus, record.contactMessage);
      await page.waitForResponse(response =>
      response.url().includes('/contact.php') && response.status() === 200)
      await expect(evisaKenyaHomePage.submit).toHaveClass(/sent/);
    });
  };
  
for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego z pustym polem Full Name', async () => {
      await captcha.AcceptCaptcha();
      await evisaKenyaHomePage.sendMessage('', record.contactEmail, record.contactMessage);
      await expect(evisaKenyaHomePage.submit).not.toHaveClass(/sent/);
      await expect(evisaKenyaHomePage.alertMailed).not.toBeVisible()
    });
  };
  
for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego z pustym polem email', async () => {
      await captcha.AcceptCaptcha();
      await evisaKenyaHomePage.sendMessage(record.contactName, '', record.contactMessage);
      await expect(evisaKenyaHomePage.submit).not.toHaveClass(/sent/);
      await expect(evisaKenyaHomePage.alertMailed).not.toBeVisible()
    });
  };
  
for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego z pustym polem message', async () => {
      await captcha.AcceptCaptcha(); 
      await evisaKenyaHomePage.sendMessage(record.contactName, record.contactEmail, '');
      await expect(evisaKenyaHomePage.submit).not.toHaveClass(/sent/);
      await expect(evisaKenyaHomePage.alertMailed).not.toBeVisible()
    });
  };
  
for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego ze złym emailem', async () => {
      await captcha.AcceptCaptcha();
      await evisaKenyaHomePage.sendMessage(record.contactName, record.wrongContactEmail, record.contactMessage);
      await expect(evisaKenyaHomePage.submit).not.toHaveClass(/sent/);
      await expect(evisaKenyaHomePage.alertMailed).not.toBeVisible()
    });
  };

for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego ze złym Full Name', async () => {
      await captcha.AcceptCaptcha();
      await evisaKenyaHomePage.sendMessage(record.wrongContactName, record.contactEmail, record.contactMessage);
      await expect(evisaKenyaHomePage.submit).not.toHaveClass(/sent/);
      await expect(evisaKenyaHomePage.alertMailed).not.toBeVisible()
    });
  };

for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego z mailem bez kropki', async () => {
      await captcha.AcceptCaptcha();
      await evisaKenyaHomePage.sendMessage(record.wrongContactName, record.contactEmailWithoutDot, record.contactMessage);
      await expect(evisaKenyaHomePage.submit).not.toHaveClass(/sent/);
      await expect(evisaKenyaHomePage.alertMailed).not.toBeVisible()
    });
  }; 
  
for (const record of records) {
    test.skip('Wysłanie formularza kontaktowego bez wypełnionej kapczy', async () => {
      await evisaKenyaHomePage.sendMessage(record.contactName, record.contactEmail, record.contactMessage);
      await expect(evisaKenyaHomePage.submit).not.toHaveClass(/sent/);
      await expect(evisaKenyaHomePage.alertMailed).toHaveText('Invalid captcha')
    });
  };