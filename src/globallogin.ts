
import { Browser, chromium, Page } from "@playwright/test";

(async ()=>{

 let browser:Browser = await chromium.launch({channel: 'chrome',headless:false});
  
    let page:Page = await browser.newPage()
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    // await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('Surya');
    // await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('Test1234');
    // await page.getByRole('button', { name: 'Login' });

})
();
