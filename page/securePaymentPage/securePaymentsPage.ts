import { Locator, Page, expect } from "@playwright/test";
import * as allure from "allure-js-commons";
export class SecurePaymentsPage {
    readonly page: Page;
    readonly checkTotal: Locator;
    readonly wniosek: Locator;
    readonly toogle: Locator;
    readonly products: Locator;
    readonly checkWalute: Locator; 
    readonly checkStatus: Locator;
    readonly checkInsurance: Locator;
    readonly checkDenialProtecton: Locator;
    readonly testModePay: Locator;
    readonly payButton: Locator;
    readonly insurance:Locator
    public walutaValue: string; 
   

    constructor(page: Page){
        this.page = page;
        this.checkWalute = page.locator("(//div[@class='price-total price-total-expandable price-total-flex'])[2]");
        this.checkStatus = page.getByText('Evisa Fee €');
        this.checkDenialProtecton = page.getByText('Denial Protection Fee €');
        this.checkTotal = page.getByText('Total: €').nth(1);
        this.wniosek = page.locator('#hexId');
        this.toogle = page.locator('.ee-price-box button:has(svg):visible');
        this.products = page.locator('.price-total-details').nth(1);
        this.testModePay = page.locator("(//div[@data-payment-name='Test Mode'])[1]");
        this.payButton = page.locator('#pay-btn');
}
    async PrintProducts(country_id){
        await allure.step("Sprawdzam numer wniosku", async () => { 
            await this.page.waitForLoadState('domcontentloaded');
            const wniosek = await this.wniosek.textContent();
            console.log("Kraj : " + country_id + " Numer wniosku: " + wniosek);
          });
    };

    async CheckerEuroInsurance(){
        await allure.step("Sprawdzam ustawioną walutę domyślną", async () => { 
            const waluta = await this.checkWalute.textContent();
            console.log(waluta);
            await expect(waluta).toContain("€") });
        await allure.step("Sprawdzam czy dodał się produkt Insurance", async () => { 
            await this.toogle.click();
            const products = await this.products
            await expect(products).toContainText('Insurance Fee')
          });
    };

    async CheckerEuroWithoutInsurance(){
        await allure.step("Sprawdzam ustawioną walutę domyślną", async () => { 
            const waluta = await this.checkWalute.textContent();
            console.log(waluta);
            await expect(waluta).toContain("€") });
        await allure.step("Sprawdzam czy nie dodał się produkt Insurance", async () => { 
            await this.toogle.click();
            const products = await this.products
            await expect(products).not.toContainText('Insurance Fee')
          });
    };

    async CheckerDolar(){
        await allure.step("Sprawdzam walutę", async () => { 
            const waluta = await this.checkWalute.textContent();
            console.log(waluta)
            await expect(waluta).toContain("$"); });
          
        await allure.step("Sprawdzam produkty", async () => { 
            const products = await this.products.textContent();
            console.log("Produkty i ich ceny : " + products); });
    };

    async TestModePay(){
        await allure.step("Płace test mode", async () => { 
            await this.page.waitForLoadState('load');
            await this.testModePay.click();
            await this.payButton.click();});
    }
    
    async CheckPrice(){
        await allure.step("Sprawdzam walutę na stronie SP", async () => { 
            this.walutaValue = String(await this.checkWalute.textContent());
        });   

        return this.walutaValue;
    }
}