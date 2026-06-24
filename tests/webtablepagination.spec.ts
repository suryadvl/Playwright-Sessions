import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('webtable pagination test' , async({page})=>{

  await page.goto("https://naveenautomationlabs.com/opencart/ui/webtable-pagination.html");

  while(true){

    let isUserPresent = await page.getByRole('cell',{name: 'john_doe'}).first().isVisible();
     if(isUserPresent){

       await page.locator('#dataTable').filter({hasText:'john_doe'}).first().locator('input[type="checkbox"]').check();
       break; 
       }
    
       else{
       // ele is not present on 1st page.
     // click on next icon

       let  nexEle = page.getByRole('button',{name:'>'});
        await nexEle.click();

       }
    

     }

     await page.pause();
  })