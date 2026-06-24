// acheving browser context

import { Browser , BrowserContext, chromium, Page } from "@playwright/test";

(async ()=>{

    let browser :Browser = await chromium.launch({channel: 'chrome', headless:false});
       let ctx1:BrowserContext = await browser.newContext();
      let ctx2:BrowserContext = await browser.newContext();

      let p1:Page= await ctx1.newPage();
      let p2:Page= await ctx1.newPage();

            

}) ();