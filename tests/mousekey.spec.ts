import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('rightclick test' , async({page})=>{

  await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");

  await page.getByText('right click me',{exact: true }).click({button: 'right'});

  await page.pause();

  await page.getByText('Copy',{exact:true}).click();
   
})

test('menusubmenuhandle test' , async({page})=>{

 await page.goto("https://www.spicejet.com/");

//await page.getByText('Add-ons', { exact: true }).hover();

await page.getByText('Travel Policies', { exact: true }).hover();

await page.getByText('Passenger Rights', {exact: true}).waitFor({state:'visible'});

await page.getByText('Passenger Rights', {exact:true}).click();

await page.pause();



})

test('drag and drop test' , async({page})=>{

 await page.goto("https://jqueryui.com/resources/demos/droppable/default.html");
 
 let source = page.locator('#draggable');
 let target = page.locator('#droppable');
  
 await source.dragTo(target);
 await page.pause();
})


test('keyboard enter handling test' , async({page})=>{

 await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
 
 let searchbox = page.getByRole('textbox' , {name: 'Search'});

 await searchbox.fill('macbook');
 
 // press Enter

 await searchbox.press('Enter');
 
 await page.pause();


})

test('keyboard tab sequence handling test' , async({page})=>{

 await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

 let firstName = page.getByRole('textbox',{name: 'First Name'}); 

 await firstName.fill('Surya');
 
 await firstName.press('Tab');
 await page.keyboard.type('DVL');

 await page.keyboard.press('Tab');
 await page.keyboard.type('surya@gmail.com');

 await page.keyboard.press('Tab');
 await page.keyboard.type('1234567890');

 await page.keyboard.press('Tab');
 await page.keyboard.type('surya@123');

 await page.keyboard.press('Tab');
 await page.keyboard.type('surya@123');


   await page.keyboard.press('Tab'); // no radio button
   await page.keyboard.press('Tab'); // privacy policy link
   await page.keyboard.press('Tab'); // checkbox

   await page.keyboard.press('Space'); // clicn on the checkbox
 
   await page.keyboard.press('Enter');  

await page.pause();

}) 

