import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('pseudo test' , async({page})=>{
await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

await page.evaluate(()=>){

   // window.getComputedStyle(document.querySelector('label[for="input-firstname"]')!,'::before').getPropertyValue('content');
 
   let content = await page.evaluate(()=>){

    return window.getComputedStyle(
         document.querySelector('label[for="input-firstname"]')!,'::before')
          .getPropertyValue('content');
     
   }

}   
)