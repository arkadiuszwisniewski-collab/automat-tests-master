import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { test } from '@playwright/test';
import { VisaForTurkeyHomePage } from '../../page/visaForTurkeyPage/visaForTurkeyHomePage';

let visaForTurkeyHomePage: VisaForTurkeyHomePage;

const records = parse(fs.readFileSync(path.join('../automat-tests/data', 'contactForm.csv')), {
  columns: true,
  skip_empty_lines: true
});

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  visaForTurkeyHomePage = new VisaForTurkeyHomePage(page);
});


for (const record of records) {
  test('Wypełnienie formularza kontatkowego poprawnymi danymi, wysyłka i sprawdzenie wysłanych treści', async ({ page }) => {
    await visaForTurkeyHomePage.ContactForm(record.contactName, record.contactEmail, record.contactMessage);
    await visaForTurkeyHomePage.PostChecker(record.contactName, record.contactEmail, record.contactMessage);
  });
}

for (const record of records) {
  test('Wypełnienie formularza kontatkowego mail z + w nazwie', async ({ page }) => {
    await visaForTurkeyHomePage.EmailContact(record.contactEmailPlus);
    await visaForTurkeyHomePage.SendButton();
  });
}

for (const record of records) {
  test('Wypełnienie formularza kontatkowego mail z @ w nazwie bez domeny', async ({ page }) => {
    await visaForTurkeyHomePage.EmailContact(record.wrongContactEmail);
    await visaForTurkeyHomePage.SendButton();
  });
}

for (const record of records) {
  test('Wypełnienie formularza kontatkowego mail bez . po domenie', async ({ page }) => {
    await visaForTurkeyHomePage.EmailContact(record.contactEmailWithoutDot);
    await visaForTurkeyHomePage.SendButton();
  });
}

for (const record of records) {
  test('Wypełnienie formularza kontatkowego błedny contact name', async ({ page }) => {
    await visaForTurkeyHomePage.NameContact(record.wrongContactName);
    await visaForTurkeyHomePage.SendButton();
  });
}

for (const record of records) {
  test('Wysłanie pustego formularza', async ({ page }) => {
    await visaForTurkeyHomePage.SendButton();
  });
}