import { test, expect ,Page, chromium, Browser, FrameLocator, Frame} from '@playwright/test'; 

test('shadowtest' , async({page})=>{

await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");

await page.locator('#shadow-btn').click();

// form

await page.locator('#username').fill('Surya');
await page.locator('#submit-btn').click();

// 3 Two-Level Nested Shadow DOM

await page.locator('#inner-input').fill('Surya');
await page.pause();


})