import { test, expect ,Page, chromium, Browser} from '@playwright/test'; 

test('locatorpractice' ,async ({page})=>{
await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
await page.getByRole('radio',{name: 'Yes'}).click();




})