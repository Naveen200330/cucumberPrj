import { Before,After, setDefaultTimeout } from "@cucumber/cucumber";
import { Browser,BrowserContext,chromium,Page } from "@playwright/test";

// let browser:Browser;
// let browserContext:BrowserContext;
// let page:Page;
setDefaultTimeout(60000);
Before(async function () {

     this.browser= await chromium.launch({
        headless:false
 } );

 this.browserContext= await this.browser.newContext();

 this.page=await this.browserContext.newPage();
    
})

After(async function (){

    await this.browser.close();
    await this.browserContext.close();
    await this.page.close();
})