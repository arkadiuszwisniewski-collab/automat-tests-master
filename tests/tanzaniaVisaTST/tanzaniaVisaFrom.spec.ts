import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { expect, test } from '@playwright/test';
import { TanzanianVisaHomePage } from '../../page/tanzaniaVisaPage/tanzaniaVisaHomePage';

let tanzanianVisaHomePage: TanzanianVisaHomePage;

const records = parse(fs.readFileSync(path.join('../automat-tests/data', 'contactForm.csv')), {
  columns: true,
  skip_empty_lines: true
});


test.beforeEach(async ({ page }) => {
    await page.goto('/');
    tanzanianVisaHomePage = new TanzanianVisaHomePage(page);
});

for (const record of records){
  test('Wysłanie formularza kontaktowego z poprawnymi danymi', async ({ page }) => {
    await tanzanianVisaHomePage.contactMessage(record.contactName, record.contactEmail, record.contactMessage);
    await page.waitForResponse(response =>
      response.url().includes('/send-mail') && response.status() === 200)
   });
  }

for (const record of records){
  test('Wysłanie formularza kontaktowego z niepoprawnym name', async () => {
    await tanzanianVisaHomePage.contactMessage(record.wrongContactName, record.contactEmail, record.contactMessage);
    await expect(tanzanianVisaHomePage.sendButton).not.toHaveClass(/sent/);
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z niepoprawnym emailem do @', async () => {
    await tanzanianVisaHomePage.contactMessage(record.contactName, record.wrongContactEmail, record.contactMessage);
    await expect(tanzanianVisaHomePage.sendButton).not.toHaveClass(/sent/);
   
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z niepoprawnym emailem z dodaniem plusa', async () => {
    await tanzanianVisaHomePage.contactMessage(record.contactName, record.contactEmailPlus, record.contactMessage);
    await expect(tanzanianVisaHomePage.sendButton).not.toHaveClass(/sent/);
   
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z niepoprawnym emailem bez kropki', async () => {
    await tanzanianVisaHomePage.contactMessage(record.contactName, record.contactEmailWithoutDot, record.contactMessage);
    await expect(tanzanianVisaHomePage.sendButton).not.toHaveClass(/sent/);
   
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z pustym polem name', async () => {
    await tanzanianVisaHomePage.contactMessage('', record.contactEmail, record.contactMessage);
    await expect(tanzanianVisaHomePage.sendButton).not.toHaveClass(/sent/);
   
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z pustym polem email', async () => {
    await tanzanianVisaHomePage.contactMessage(record.contactName, '', record.contactMessage);
    await expect(tanzanianVisaHomePage.sendButton).not.toHaveClass(/sent/);
});}

for (const record of records){
  test('Wysłanie formularza kontaktowego z pustym polem message', async () => {
    await tanzanianVisaHomePage.contactMessage(record.contactName, record.contactEmail, '');
    await expect(tanzanianVisaHomePage.sendButton).not.toHaveClass(/sent/);
});}
