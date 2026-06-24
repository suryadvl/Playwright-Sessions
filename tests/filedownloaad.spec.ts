import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('file download test' , async({page})=>{

  await page.goto("https://the-internet.herokuapp.com/download");
  
  let [downlaod] = await Promise.all([

    page.waitForEvent('download'),
    page.getByRole('link',{name: 'testfile.txt'}).click()

]);
  
// get the file name
console.log('file name : ' , downlaod.suggestedFilename());

// save the file to a specific path

await downlaod.saveAs('./downloads' + downlaod.suggestedFilename());

await page.pause();


})