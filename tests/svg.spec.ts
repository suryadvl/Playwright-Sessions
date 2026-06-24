import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('svg' , async({page})=>{

await page.goto("https://www.flipkart.com/");

await page.getByRole('textbox',{name:'Search for Products, Brands and More'}).fill('macbook');
await page.getByRole('button',{name:'Search for Products, Brands and More'}).locator('//*[local-name()="svg"]').click();

await page.pause();


})


// SVG 

test('svg graph test' , async({page})=>{
   
await page.goto("https://petdiseasealerts.org/forecast-map");
await page.waitForTimeout(5000);

  // await page.frameLocator('//iframe[contains(@id,"mao-instance")]')
let frame = await page.frameLocator('iframe[id*= "map-instance"]');
     
  // css - svg#map-svg g#regions g.region
let allRegions = await frame.locator('svg#map-svg g#regions g.region').all();
  console.log('total no of regions :' , allRegions.length);


  // to get the region countries

for(let reg of allRegions){
   //await reg.hover();
   let box = await reg.boundingBox();
   let centerX=  box!.x+box!.width/2;
   let centerY=  box!.y+box!.height/2;
  
await page.mouse.move(centerX,centerY);
     
    let stateName = await reg.getAttribute('id');
console.log(stateName);
    await page.waitForTimeout(500);
}
await page.pause();
})

