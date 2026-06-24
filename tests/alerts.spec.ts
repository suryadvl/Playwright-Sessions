// javascript alerts

// 3 types of alerts 

// 1. Alert , 2. confirm 3. prompt

// In PW -> crete 1 listener and it wil handle the alerts

import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('js alert popup handle test' , async({page})=>{

   // create alert jsut to accept it

     page.once('dialog',async (popup)=> {
     if(popup.type()==='alert'){
        console.log(popup.message());
       await popup.accept();
     }
     });


     // 2. confirm alert

     page.once('dialog',async (popup)=> {
     if(popup.type()==='confirm'){
        console.log(popup.message());
       await popup.accept(); // ok 
     //  await popup.dismiss(); // cancel
     }
     });

     // 3. Prompt - enetr the value and accept
      page.once('dialog',async (popup)=> {
     if(popup.type()==='prompt'){
        console.log(popup.message());
        await popup.accept("surya"); // ok 
     //  await popup.dismiss(); // cancel
     }
     });


await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
await page.getByRole('button',{name:'Click for JS Alert'}).click();

page.waitForTimeout(500);
await page.getByRole('button',{name:'Click for JS Confirm'}).click();
page.waitForTimeout(500);
await page.getByRole('button',{name:'Click for JS Prompt'}).click();
page.waitForTimeout(500);

await page.pause();



})