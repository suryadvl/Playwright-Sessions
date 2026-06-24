
import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('two window handle test' , async({browser})=>{

   let context = await browser.newContext();
   let page=  await context.newPage();
await page.goto("https://orangehrm.com/contact-sales");

   let [childWindowPage] = await Promise.all([

     context.waitForEvent('page'), // start listening the page event in the browser
      page.getByRole('link',{name:'About us'}).click()]);

     await childWindowPage.waitForLoadState();

        
    childWindowPage.bringToFront();
   

    })