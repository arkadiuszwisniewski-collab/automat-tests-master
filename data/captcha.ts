import { Locator, Page } from "@playwright/test";
import * as allure from "allure-js-commons";

const env = process.env.ENV

export class Captcha {
  readonly page: Page;
  readonly acceptCaptcha: Locator;

  constructor(page: Page){
    this.page = page;
    this.acceptCaptcha = page.frameLocator("//iframe[@title='reCAPTCHA']").locator('#recaptcha-anchor');
  }

  async setHeaderOnEE(){
    await this.page.route('**/*', async (route) => {
        const request = route.request();
        const resourceType = request.resourceType();
    
        // Pomijamy statyczne pliki (żeby CSS się nie psuł)
        const ignoredTypes = ['image', 'stylesheet', 'font', 'script'];
        if (ignoredTypes.includes(resourceType)) {
          return route.continue(); 
        }
    
        const headers = {
          ...request.headers(),
          'Test-Captcha': process.env.EE_PROD_HEADER || '' 
        };
    
        await route.continue({ headers });
      });
  }


 async Captcha(){
  await allure.step("Przełaczam captche na testową", async () => {
    if (env === 'tst'){
    await this.page.setExtraHTTPHeaders({
        'Test-Captcha': process.env.OMAN_HEADER_CAPTCHA || ''
      });}
    await this.page.setExtraHTTPHeaders({
      'Test-Captcha': process.env.OMAN_PROD_HEADER || ''
    });
  });
}

  async AcceptCaptcha(){
    await allure.step("Akceptuje Captche", async () => {
      await Promise.all([
        await this.acceptCaptcha.click(),
        this.page.waitForResponse(r => (r.url().includes('/recaptcha/enterprise/clr') || r.url().includes('/recaptcha/api2/clr')) && r.status() === 200)
      ]);
  })};
};