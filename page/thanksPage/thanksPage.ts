import { Locator, Page, expect } from "@playwright/test";
import * as allure from "allure-js-commons";
import { queryDatabase } from '../../data/dbConnections';
import path from 'path';

export class ThanksPage {
  readonly page: Page;
  readonly paymentStatus: Locator;
  readonly applicationNumber: Locator;
  readonly currencyElement: Locator;
  readonly currencyElementEE: Locator;
  readonly passedCurrency: string;
  readonly uploadLink: Locator;
  readonly header: Locator;
  readonly anotherVisa: Locator;
  readonly goToHomepage: Locator;
  readonly anotherVisaWithoutUpload: Locator;
  readonly applicationNumberEE: Locator;
  readonly uploadButton: Locator;
  readonly boxes: Locator;
  readonly inputs: Locator;
  readonly sendDocuments: Locator;
  readonly loader: (input: Locator) => Locator;
  readonly uploadConfirmation: Locator;
  readonly thirdStepInfo: Locator;
  readonly idStr:Locator;

  constructor(page: Page) {
    this.page = page;
    this.paymentStatus = page.locator("(//div[@class='mainbar__header'])[1]");
    this.applicationNumberEE = page.locator("//div[@class='form-third-step-application-info']//strong");
    this.applicationNumber = page.locator("//div[@class='mainbar__applicationNumber']//b");
    this.currencyElement = page.locator("(//div[@class='table__col'])[10]");
    this.currencyElementEE = page.locator("//div[@id='ee-apply-form']//div[5]//span[1]");
    this.uploadLink = page.locator("(//a[@class='mainbar__button mainbar__button--green'])[1]");
    this.header = page.locator("(//div[@class='mainbar__header'])[1]");
    this.anotherVisa = page.locator("(//a[@class='mainbar__button'])[1]");
    this.goToHomepage = page.locator("(//a[@class='mainbar__button'])[2]");
    this.anotherVisaWithoutUpload = page.locator("(//a[@class='mainbar__button mainbar__button--green'])[1]");
    this.uploadButton = this.page.locator("a.mainbar__button--green:has-text('upload documents')").or(this.page.locator("button.btn").first());
    this.boxes = page.locator(".input-box.input-file-box.input-box-upload")
    this.inputs = page.locator('input[type="file"][name^="file-"]').or(page.locator('input[type="file"][name$="holder"]'));
    this.sendDocuments = page.locator('.upload-button-container button.btn[type="button"]')
    this.loader = (input: Locator) => input.locator("xpath=ancestor::div[contains(@class,'input-file-box')]").locator(".ee-form-loader");
    this.uploadConfirmation = page.locator(".upload-header");
    this.thirdStepInfo = page.locator(".form-third-step-application-info");
    this.idStr = page.locator(".ee-form-sidebar-applicationnumber");
  };

  async PaymentsCheckerDatabase(passedCurrency) {
    await this.applicationNumber.isEnabled();
    const id = await this.applicationNumber.allTextContents();
    console.log(id);

    await allure.step("Sprawdzam czy wniosek został opłacony w bazie", async () => {
      const payment = await queryDatabase(`SELECT payed FROM ety.forms WHERE id_str="${id}"`);
      expect(payment[0].payed).toEqual("1");
    });

    await allure.step("Sprawdzam, czy jeśli trzeba wgrać dokumenty to czy wyświetla się link do uploadu i getAnotherVisa", async () => {
      const document = await queryDatabase(`SELECT status FROM ety.forms WHERE id_str="${id}"`);
      if (document[0].status === "8") {
        await this.uploadLink.isEnabled();
        await this.header.isEnabled();
        await this.anotherVisa.isEnabled();
      } else {
        await allure.step("Nie jest wymagane wgranie dokumentów, sprawdzam czy jest przekierowanie do homepage i another visa", async () => { });
        await this.goToHomepage.isEnabled();
        await this.anotherVisaWithoutUpload.isEnabled();
        await this.header.isEnabled();

      }
    });

    await allure.step("Ustawiam test mode na 0 i automation status na 1", async () => {
      await queryDatabase(`UPDATE ety.forms SET test_mode = 0, automation_status = 1 WHERE id_str="${id}"`);
    });

    // await allure.step("Porównuję przekazaną walutę z SP z wartością na ThanksPage", async () => {
    //   const displayedCurrency = (await this.currencyElement.textContent())
    //   const ClearPassedCurrency = passedCurrency.replace(/\s/g,'');
    //   const completePassedCurrency = ClearPassedCurrency.replace(/[^0-9€$]/g, '');
    //   await expect(displayedCurrency[0]).toEqual(completePassedCurrency[0]);
    // });
  }

  async PaymentsCheckerDatabaseEE() {
    await this.applicationNumberEE.isEnabled();
    const id = await this.applicationNumberEE.allTextContents();
    console.log(id);

    await allure.step("Sprawdzam czy wniosek został opłacony w bazie", async () => {
      const payment = await queryDatabase(`SELECT payed FROM ety.forms WHERE id_str="${id}"`);
      expect(payment[0].payed).toEqual("1");
    });

    // await allure.step("Porównuję przekazaną walutę z SP z wartością na ThanksPage", async () => {
    //   const displayedCurrency = (await this.currencyElementEE.textContent())
    //   const ClearPassedCurrency = passedCurrency.replace(/\s/g,'');
    //   const completePassedCurrency = ClearPassedCurrency.replace(/[^0-9€$]/g, '');
    //   const displayedCurrencClear = displayedCurrency?.replace(/[^0-9€$]/g, '');
    //   await expect(displayedCurrencClear[0]).toEqual(completePassedCurrency[0]);
    // });

  }

  async uploadEE() {
    const files = [
      path.resolve(__dirname, "..", "..", "data", "upload", "example.png"),
      path.resolve(__dirname, "..", "..", "data", "upload", "example.jpg"),
      path.resolve(__dirname, "..", "..", "data", "upload", "example.heic"),
      path.resolve(__dirname, "..", "..", "data", "upload", "example.pdf"),
    ];

    await allure.step("Klikam przycisk upload documents", async () => {
      await this.uploadButton.first().click();
    });

    if (this.page.url().includes("applicationform")) {
      console.log("Upload zdjęć nie jest wymagany. Przerywam test");
      return;
    }

    await allure.step("Czekam aż załadują się pola do uploadu", async () => {
      await this.boxes.first().waitFor({ state: "attached" });
    });

    const inputs = this.inputs;
    const inputCount = await inputs.count();

    for (let i = 0; i < inputCount; i++) {
      await allure.step(`Wgrywam plik do inputa ${i + 1}`, async () => {
        const input = inputs.nth(i);
        const filePath = files[i % files.length];

        await input.setInputFiles(filePath);

        const loader = this.loader(input);
        await loader.waitFor({ state: "hidden" });
      });
    }

    await allure.step("Wysyłam dokumenty", async () => {
      await this.sendDocuments.click();
    });

    await allure.step("Sprawdzam czy zdjęcia zostały poprawnie wgrane", async () =>{
      await this.uploadConfirmation.isVisible();
    });
  }
}