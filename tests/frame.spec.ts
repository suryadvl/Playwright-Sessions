import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('frametest' , async({page})=>{

await page.goto("https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/");

await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();
let framelocator: FrameLocator =  page.frameLocator('#frame-one748593425');
await framelocator.getByRole('textbox', {name:'location'}).fill('Hyderabad');

await page.pause();


})

test('Frametitletest' , async({page})=>{

await page.goto("https://www.londonfreelance.org/courses/frames/index.html");

let header= await page.frameLocator('[name = "main"]').getByRole('heading',{level:2 }).innerText();
console.log(header);

await page.pause();


})



test('totalframes' , async({page})=>{

await page.goto("https://www.londonfreelance.org/courses/frames/index.html");

// let framecount = page.frames().length;
// console.log(framecount);

let allFrames:Frame[] = page.frames();
 let framecount = allFrames.length;
console.log(framecount);

for(let fr of allFrames){
  let framename = fr.name();
  let frameurl = fr.url();

  console.log(framename , frameurl);


}


await page.pause();

})

test('nestedframes' , async({page})=>{

await page.goto("https://www.dezlearn.com/nested-iframes-example/");

await page.frameLocator('#parent_iframe').frameLocator('#iframe1').getByRole('button',{name: 'Click Here'}).click();

await page.pause();

})


