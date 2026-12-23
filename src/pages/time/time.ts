import { basclass } from "../basePage";
import { Locator,expect,Page } from "@playwright/test";

export class timePage extends basclass{

    private readonly timeModule:Locator;
    private readonly employeeName:Locator;
    private readonly clickView:Locator;
    private readonly createTimeSheetButton:Locator;
    private readonly clickSubmit:Locator;
    private readonly enterComments:Locator;
    private readonly clickApproveButton:Locator;
    private readonly statusMessage:Locator;
    private readonly StatusFor:Locator;

constructor(page:Page){
    super(page)

  this.timeModule=page.getByRole('link', { name: 'Time' });
  this.employeeName=page.getByRole('textbox', { name: 'Type for hints...' });
  this.clickView=page.locator('form').getByRole('button', { name: 'View' });
  this.createTimeSheetButton=page.getByRole('button', { name: 'Create Timesheet' });
  this.clickSubmit=page.getByRole('button', { name: 'Submit' });
  this.enterComments=page.getByRole('textbox', { name: 'Type here' });
  this.clickApproveButton=page.getByRole('button', { name: 'Approve' });
  this.StatusFor=page.getByText('Timesheet for');
  this.statusMessage=page.getByText('Status: Approved');
  

}

async clickTimeModule():Promise<void>{
    await this.click(this.timeModule);
}

async enterEmployeeName(name:string):Promise<void>{
  
    await this.fill(this.employeeName,name);
    const suggestion=this.page.locator(".oxd-autocomplete-dropdown").filter({hasText:name});
    await suggestion.waitFor({state:"visible"});
    await suggestion.click();
}

async clickViewButton():Promise<void>{
    await this.click(this.clickView);
}

async createTimeSheet():Promise<void>{
  await this.click(this.createTimeSheetButton);
}

async submitTimeSheet():Promise<void>{
    await this.click(this.clickSubmit);
}

async enterComment(comment:string):Promise<void>{
    await this.fill(this.enterComments,comment);
}

async clickApprove():Promise<void>{
    await this.click(this.clickApproveButton);
}

async validateStatusFor():Promise<boolean>{
    return await this.StatusFor.isVisible();
}

async validateStatusMessage():Promise<boolean>{
    return await this.statusMessage.isVisible();
}


}