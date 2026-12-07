import {Locator,Page,expect} from "@playwright/test"
import path from "node:path";


export class basclass{

constructor(protected page : Page){

}

async click(locator: Locator): Promise<void>{
    await locator.click();
}
async fill(locator: Locator, value:string):Promise<void>{
    await locator.fill(value);
}
async clear(locator:Locator):Promise<void>{
    await locator.clear();
}
async getText(locator:Locator):Promise<string>{
    return (await locator.textContent()) ?? "";
}
async hover(locator:Locator):Promise<void>{
    await locator.hover();
}

async doubleClick(locator:Locator): Promise<void>{
    await locator.dblclick();
}
async rightClick(locator:Locator): Promise<void>{
    await locator.click({button:"right"})
}
async check(locator:Locator): Promise<void>{
    await locator.check();
}
async uncheck(locator:Locator): Promise<void>{
    await locator.uncheck();
}
async isVisible(locator:Locator): Promise<boolean>{
   return await locator.isVisible();
}
async selectByValue(locator:Locator,value:string ):Promise<void>{
    await locator.selectOption({value:value});
}
async selectByLabel(locator:Locator,text:string ):Promise<void>{
    await locator.selectOption({value:text});
}
async selectByIndex(locator:Locator,num:number ):Promise<void>{
    await locator.selectOption({index:num});
}
async scrollIntoView(locator:Locator):Promise<void>{
    await locator.scrollIntoViewIfNeeded();
}
async waitForVisible(locator:Locator):Promise<void>{
    await locator.waitFor({state:"visible"});
}
async waitForHidden(locator:Locator):Promise<void>{
    await locator.waitFor({state:"hidden"});
}
async verifyText(locator:Locator,expextedText:string):Promise<void>{
   return await expect(locator).toHaveText(expextedText);
}
async verifyTitle(locator:Locator,expextedTitle:string):Promise<void>{
   return await expect(locator).toHaveText(expextedTitle);
}
async buttonEnabled(locator:Locator):Promise<void>{
   return await expect(locator).toBeEnabled();
}
async fileUploadInp(locator:Locator,file:string):Promise<void>{
    await locator.setInputFiles(path.join(__dirname,"../data",file));
}

async fileUpload(locator:Locator,file:string):Promise<void>{
    await locator.setInputFiles(path.join(__dirname,"../data",file));
}


}
