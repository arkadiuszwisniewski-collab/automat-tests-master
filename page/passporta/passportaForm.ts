import { Page } from '@playwright/test';
import { constants } from 'buffer';

export async function waitForStepToBeLoaded(page: Page) {
    await page.waitForSelector('.ee-form-inner') // może być też regex lub string
}

export  async function fillCurrentStep(page: Page, data: Record<string, string>) {
    await fillSelects(page, data);
    await fillInputs(page, data);
    await fillRadioButtons(page, data);

    //secound step akceptacja
    const apply = page.locator("//button[normalize-space()='SEND APPLICATION']");
    const nextStep = page.locator("//button[normalize-space()='NEXT STEP']");
    if (await apply.isVisible()){
      await apply.click();
    } else if (await nextStep.isVisible()){
        await nextStep.click();
        await fillRadioButtons(page, data);
    }

    async function fillSelects(page: Page, data: Record<string, string>) {
      // wybieranie z selectów
      const multiselects = page.locator('.multiselect__tags');
      const count = await multiselects.count();
      
      for (let i = 0; i < count; i++) {
        const multiselect = multiselects.nth(i);
      
        if (await multiselect.isVisible()) {
          await multiselect.click();
      
          const parent = multiselect.locator('..');
          const options = parent.locator('li.multiselect__element span');
          const parentNationality = parent.locator('..').locator('..');
          const optionsCount = await options.count();

          switch(await parentNationality.getAttribute('id')){
            //wybierz nationality z pliku
            case 'nationality':
              for(let a=0; a < optionsCount; a++){
                const optionTitleSpan = options.locator('.option__title');
                if(await optionTitleSpan.nth(a).getAttribute('data-option-value') === data.nationality){
                  optionTitleSpan.nth(a).click();
                  break;
                }            
              }
              break;
            default:
              if (optionsCount > 5) {
                await options.nth(2).click();
              } else if (optionsCount > 0) {
                await options.first().click();
              }
          }
        }
      }
    }  

    async function fillInputs(page: Page, data: Record<string, string>) {
      const filledFields = new Set<string>();
      // uzupełnianie labelek
      const inputs = await page.$$('input:not([type="hidden"]):not([disabled]):not([readonly])');
      for (const input of inputs) {
        const id = await input.getAttribute('id') || await input.getAttribute('name') || '';
        const placeholder = await input.getAttribute('placeholder') || '';
        const type = await input.getAttribute('type') || 'text';
        const visible = await input.isVisible();
        const label = id || placeholder;

        if (!visible || filledFields.has(label)) continue;
          switch (type) {
            case 'name':
              await input.fill(data[id] || 'test');
              break;
            case 'surname':
              await input.fill(data[id] || 'test');
              break;
            case 'email':
              await input.fill(data[id] || 'powiadomienia@evisa.express');
              break;
            case 'passport-number':
              await input.fill(data[id] || 'testowyPassportNumber123')
            case 'tel':
              await input.fill(data[id] || '123456789');
              break;
            default:
              await input.fill(data[id] || data[placeholder] || `Test value`);
          }
      }
    }

    async function fillRadioButtons(page: Page, data: Record<string, string>) {
      // zaznaczenie wszystkich produktów dodatkowych jako NO
      const allNoOptions = page.locator('input[type="radio"][value="997"]');
      const countNo = await allNoOptions.count();

      for (let i = 0; i < countNo; i++) {
        const input = allNoOptions.nth(i);
        if (await input.isVisible({ timeout : 100 }).catch(() => false)) {
          await input.check();
          continue;
        }

        const inputId = await input.getAttribute('id');
        if (inputId) {
          const label = page.locator(`label[for="${inputId}"]`);
          if (await label.isVisible()) {
            await label.click();
          }
        }
      }
      
      //all terms accept
      const terms = page.locator("//label[normalize-space()='Check all (checks all the checkboxes below)']");
      if (await terms.isVisible()){
        await terms.check();
      }
    }
  }

export async function clickOnNextButton(page: Page) {
     const nextButton = await page.$('button:has-text("Send Application"), button:has-text("SEND APPLICATION"), button:has-text("Send and Pay"), button:has-text("SEND AND PAY")');
     if (nextButton && await nextButton.isVisible()) {
      await Promise.all([
        nextButton.click().catch(() => {}),
        page.waitForNavigation({ waitUntil: 'load'}).catch(() => {})
      ]);
    }
}
