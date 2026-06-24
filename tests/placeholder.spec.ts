import { test, expect ,Page, chromium, Browser} from '@playwright/test'; 

test('placeholder' ,async ({page})=>{
await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

await page.getByPlaceholder('First Name').highlight();

await page.pause();
});
