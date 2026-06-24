
// IIFE  - immediate invoke function expression.

import { Browser, chromium, Page } from "@playwright/test";

(async ()=>{

 let browser:Browser = await chromium.launch({channel: 'chrome',headless:false});
 let page: Page=  await browser.newPage();
 await page.goto('https://www.google.com');
 page.waitForTimeout(3000);
 let title:string = await page.title();
 console.log(title);
 let url:string = page.url();
  console.log(url);
 browser.close();
})();
