import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import { VisaSaudiHomePage } from "../../page/visaSaudiArabiaPage/visaSaudiHomePage";

let visaSaudiHomePage: VisaSaudiHomePage;

const records = parse(fs.readFileSync(path.join('../automat-tests/data', 'contactForm.csv')), { 
  columns: true,
  skip_empty_lines: true
});

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  visaSaudiHomePage = new VisaSaudiHomePage(page);
});

for (const record of records) {
  test('Wysłanie formularza kontaktowego z prawidłowymi danymi', async ({page}) => {
    await visaSaudiHomePage.sendMessage(record.contactName, record.contactEmail, record.contactMessage);
    await page.waitForResponse(response =>
      response.url().includes('/contact.php') && response.status() === 200)
  });
};

for (const record of records) {
  test('Wysłanie formularza kontaktowego z emailem zawierającym +', async ({page}) => {
    await visaSaudiHomePage.sendMessage(record.contactName, record.contactEmailPlus, record.contactMessage);
    await page.waitForResponse(response =>
      response.url().includes('/contact.php') && response.status() === 200)
  });
};

for (const record of records) {
  test('Wysłanie formularza kontaktowego z pustym polem Full Name', async () => {
    await visaSaudiHomePage.sendMessage('', record.contactEmail, record.contactMessage);
    await expect(visaSaudiHomePage.submit).not.toHaveClass(/sent/);
  });
};

for (const record of records) {
  test('Wysłanie formularza kontaktowego z pustym polem email', async () => {
    await visaSaudiHomePage.sendMessage(record.contactName, '', record.contactMessage);
    await expect(visaSaudiHomePage.submit).not.toHaveClass(/sent/);
  });
};

for (const record of records) {
  test('Wysłanie formularza kontaktowego z pustym polem message', async () => {
    await visaSaudiHomePage.sendMessage(record.contactName, record.contactEmail, '');
    await expect(visaSaudiHomePage.submit).not.toHaveClass(/sent/);
  });
};

for (const record of records) {
  test('Wysłanie formularza kontaktowego z niepoprawnym adresem email', async () => {
    await visaSaudiHomePage.sendMessage(record.contactName, record.wrongContactEmail, record.contactMessage);
    await expect(visaSaudiHomePage.submit).not.toHaveClass(/sent/);
  });
};

for (const record of records) {
  test('Wysłanie formularza kontaktowego z mailem bez kropki', async () => {
    await visaSaudiHomePage.sendMessage(record.wrongContactName, record.contactEmailWithoutDot, record.contactMessage);
    await expect(visaSaudiHomePage.submit).not.toHaveClass(/sent/);
  });
};