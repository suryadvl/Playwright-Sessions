import { test, expect ,Page, chromium, Browser} from '@playwright/test'; 

test('locator chain test' , async({page})=>{

    await page.goto("https://orangehrm.com/contact-sales");
    page.getByRole('combobox',{name :'Country'}).selectOption('Afghanistan');

      await page.waitForTimeout(3000);
    page.getByRole('combobox',{name :'Country'}).selectOption({label:'Andorra'});

     await page.waitForTimeout(3000);

      page.getByRole('combobox',{name :'Country'}).selectOption({index :10});

     await page.pause();

})



test('multiselect test' , async({page})=>{

    await page.goto("https://selenium08.blogspot.com/2019/11/dropdown.html");
    await page.locator('[name = "Month"]').selectOption(["January","May"]);

    await page.pause();

})

test('multiselect dropdown test' , async({page})=>{

    await page.goto("https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/");
    await page.locator('#justAnInputBox').click();
        await page.pause();

})
