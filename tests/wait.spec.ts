import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('wait test' , async({page})=>{

await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

// css,xpath we use this method
// this is old legacy method.

// let mseg = await page.waitForSelector('.sucess');
// let text = await mseg.textContent();
// console.log(text);

//(await page.waitForSelector('#input-firstname')).fill('surya');

 //await page.waitForLoadState()  // use for navigating to pages.not use for elements

 //await page.waitForURL(/.*register.*/);

 // wait for
 //await page.getByRole('heading',{name:'Register Account',level:1}).waitFor({timeout:5000,state:'visible'});

 expect(page.getByRole('heading',{name:'Register Account',level:1})).toHaveText('Register Account1');

 

 
//await page.pause();


})


test('expect assertion  test' , async({page})=>{

await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

expect(page.url()).toContain('account/register');

let header = page.getByRole('heading',{name:'Register Account'});

await expect(header).toBeVisible();
await expect.soft(header).toHaveText('Register Accoun111');

await expect(page.locator('aside#column-right a')).toHaveCount(13);


})



test('expect  assertion for elementstate test' , async({page})=>{

await page.goto("https://naveenautomationlabs.com/opencart/ui/elementstate.html");

await expect(page.locator('#firstname')).toBeEmpty();
await expect(page.locator('#email')).toBeEmpty();
await expect(page.locator('#register-btn')).toBeDisabled({timeout:10000});

await expect(page.locator('#input-firstname')).toBeEditable();


})

test('expect  assertion for element attribute  test' , async({page})=>{

await page.goto("https://naveenautomationlabs.com/opencart/ui/elementstate.html");

await expect(page.locator('#firstname')).toHaveAttribute('placeholder' , 'Enter first name');


 

})