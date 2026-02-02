import { chromium } from "@playwright/test";


// async function globalsetup() {
//     let browser=await chromium.launch();   
//    let context= await browser.newContext();
//   let  page= await context.newPage(); 
//   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//     await page.fill('input[name="username"]',"Admin");      
//     await page.fill('input[name="password"]',"admin123");
//     await page.click('button[type="submit"]');
//     await page.context().storageState({path:"./Playwright/.auth/auth.json"});

// }

async function globalsetup() {
     let browser=await chromium.launch();   
   let context= await browser.newContext();
  let  page= await context.newPage(); 
await page.goto('https://www.valsoftcorp.com/');
   await page.context().storageState({path:"./Playwright/.auth/auth.json"});

}
export default globalsetup;