import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import { VisaToIndiaHomePage } from '../../page/visaToIndiaPage/visaToIndiaHomePage';
import { VisaToIndiaForm } from '../../page/visaToIndiaPage/visaToIndiaFrom';

let visaToIndiaHomePage: VisaToIndiaHomePage;
let visaToIndiaForm: VisaToIndiaForm;

const records = parse(fs.readFileSync(path.join('../automat-tests/data', 'contactForm.csv')), {
  columns: true,
  skip_empty_lines: true
});


test.beforeEach( async ({ page }) => {
  await page.goto('/');
  visaToIndiaHomePage = new VisaToIndiaHomePage(page);
  visaToIndiaForm = new VisaToIndiaForm(page);
});

for (const record of records){
  test('Wysłanie formularza kontaktowego z poprawnymi danymi', async ({ page }) => {
    await visaToIndiaHomePage.contactMessage(record.contactName, record.contactEmail, record.contactMessage);
    await page.waitForResponse(response =>
      response.url().includes('/contact.php') && response.status() === 200)
   });
  }

for (const record of records){
  test('Wysłanie formularza kontaktowego z niepoprawnym name', async () => {
    await visaToIndiaHomePage.contactMessage(record.wrongContactName, record.contactEmail, record.contactMessage);
    await expect(visaToIndiaHomePage.sendButton).not.toHaveClass(/sent/);
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z niepoprawnym emailem do @', async () => {
    await visaToIndiaHomePage.contactMessage(record.contactName, record.wrongContactEmail, record.contactMessage);
    await expect(visaToIndiaHomePage.sendButton).not.toHaveClass(/sent/);
   
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z niepoprawnym emailem z dodaniem plusa', async () => {
    await visaToIndiaHomePage.contactMessage(record.contactName, record.contactEmailPlus, record.contactMessage);
    await expect(visaToIndiaHomePage.sendButton).not.toHaveClass(/sent/);
   
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z niepoprawnym emailem bez kropki', async () => {
    await visaToIndiaHomePage.contactMessage(record.contactName, record.contactEmailWithoutDot, record.contactMessage);
    await expect(visaToIndiaHomePage.sendButton).not.toHaveClass(/sent/);
   
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z pustym polem name', async () => {
    await visaToIndiaHomePage.contactMessage('', record.contactEmail, record.contactMessage);
    await expect(visaToIndiaHomePage.sendButton).not.toHaveClass(/sent/);
   
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z pustym polem email', async () => {
    await visaToIndiaHomePage.contactMessage(record.contactName, '', record.contactMessage);
    await expect(visaToIndiaHomePage.sendButton).not.toHaveClass(/sent/);
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z pustym polem message', async () => {
    await visaToIndiaHomePage.contactMessage(record.contactName, record.contactEmail, '');
    await expect(visaToIndiaHomePage.sendButton).not.toHaveClass(/sent/);
});}



