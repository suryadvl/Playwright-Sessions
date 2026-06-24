
import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('single fileupload test' , async({page})=>{

  await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");

   page.locator('#single-file').setInputFiles("C:/Users/suryapriya/IMG-20181202-WA0018.JPG");
  
  await page.pause();

  // to remove the file just pass empty string in the setInputFiles

page.locator('#single-file').setInputFiles("");
await page.pause();

})
