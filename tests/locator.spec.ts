import { test, expect ,Page, chromium, Browser} from '@playwright/test'; 

test('registerpage' ,async ({page})=>{
await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

await page.getByRole('textbox', { name : 'First Name'}).pressSequentially('Surya',{delay:1000});
await page.getByRole('textbox' , {name : 'Last Name'}).fill('Danda');

await page.pause();
});
