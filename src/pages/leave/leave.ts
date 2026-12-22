import { basclass } from "../basePage";
import { Locator,expect,Page } from "@playwright/test";


export class leavePage extends basclass{
private readonly leaveButton:Locator;
private readonly entitlements:Locator;
private readonly addEntitlements:Locator;
private readonly employeeName:Locator;
private readonly leaveType:Locator;
private readonly entitlementNo:Locator;
private readonly saveEntitlement:Locator;
private readonly confirmEntitlementButton:Locator;
private readonly assignLeave:Locator;
private readonly formDate:Locator;
private readonly comments:Locator;
private readonly assignButton:Locator;
private readonly confirmAssign:Locator;
private readonly searchButton:Locator;
private readonly employeeLeaveList:Locator;
private readonly employeeLeaveType:Locator;
private readonly employeeStatus:Locator;
private readonly leaveList:Locator;
private readonly LeaveWithStatus:Locator;
private readonly leaveListLeaveType:Locator;

constructor(page:Page){
    super(page);

    this.leaveButton=this.page.getByRole('link',{name:"Leave"});
    this.entitlements=this.page.getByText("Entitlements ");
    this.addEntitlements=this.page.getByRole('menuitem',{name:"Add Entitlements"});
    this.employeeName=this.page.getByRole('textbox',{name:"Type for hints..."});
    //let dropDown=this.page.getByRole('option',{name:``});
    this.leaveType=this.page.getByText("-- Select --");
    this.leaveListLeaveType=this.page.getByText("-- Select --").nth(1);
    this.entitlementNo=this.page.locator("[class='oxd-input oxd-input--active']").last();
    this.saveEntitlement=this.page.getByRole('button',{name:"Save"});
    this.confirmEntitlementButton=this.page.getByRole('button',{name:"Confirm"});
    this.assignLeave=this.page.getByRole('link',{name:"Assign Leave"});
    this.assignButton=this.page.getByRole('button',{name:"Assign"});
    this.formDate=this.page.getByRole('textbox',{name:"yyyy-dd-mm"}).nth(0);
    this.comments=this.page.locator('.oxd-textarea');
    this.searchButton=this.page.getByRole('button',{name:"Search"});
    this.confirmAssign=this.page.getByRole('button',{name:"Ok"});
    this.employeeLeaveList=this.page.locator("//div[@class='oxd-table-card']/div/div[3]");
    this.employeeLeaveType=this.page.locator("//div[@class='oxd-table-card']/div/div[4]");
    this.employeeStatus=this.page.locator("//div[@class='oxd-table-card']/div/div[7]");
    this.leaveList=this.page.getByRole('link',{name:"Leave List"});
    this.LeaveWithStatus=this.page.locator(".oxd-select-text-input").nth(0);

}

async clickLeaveButton():Promise<void>{
    await this.click(this.leaveButton);
}

async clickEntitlements():Promise<void>{
    await this.click(this.entitlements);
}

async clickAddEntitlements():Promise<void>{
    await this.click(this.addEntitlements);
}

async enterEmployeeName(value:string):Promise<void>{
    await this.fill(this.employeeName,value);
    const suggestion= await this.page.getByRole('option',{name:`${value}`});
    await suggestion.waitFor({state:"visible"});
    await this.click(suggestion);
}

async selectdropdown(dropdown:any,value:string):Promise<void>{
    await this.click(dropdown);
    await this.page.getByRole('option',{name:`${value}`}).click();
}

async selectLeaveType(leaveMode:string):Promise<void>{
    await this.selectdropdown(this.leaveType,leaveMode);
}

async selectLeaveListLeaveType(leaveMode:string):Promise<void>{
    await this.selectdropdown(this.leaveListLeaveType,leaveMode);
}

async selectLeaveWithStatus(leaveStatus:string):Promise<void>{
    await this.selectdropdown(this.LeaveWithStatus,leaveStatus);
}

async EnterEntitlementsNo(number:string):Promise<void>{
    await this.fill(this.entitlementNo,number);
}

async clickSaveEntitlements():Promise<void>{
    await this.click(this.saveEntitlement);
}

async comfirmEntitlments():Promise<void>{
    await this.click(this.confirmEntitlementButton);
}

async clickAssignLeave():Promise<void>{
    await this.click(this.assignLeave);
}

async enterFromDate(date:string):Promise<void>{
    await this.fill(this.formDate,date);
}

async clickAssign():Promise<void>{
    await this.click(this.assignButton);
}

async enterComments(comments:string):Promise<void>{
    await this.fill(this.comments,comments);
}

async clickConfirmAssign():Promise<void>{
    await this.click(this.confirmAssign);
}

async clickSearchButton():Promise<void>{
    await this.click(this.searchButton);
}


async isEmployeeNameDisplayed():Promise<boolean>{
    
    const element=await this.employeeLeaveList.isVisible();
    return element;
}

async getEmployeeName():Promise<string>{
    const empName=await this.employeeLeaveList.textContent();
    const clearEmpName=empName?.replace(/\s+/g,'') ?? "";
    return clearEmpName;
}

async getLeaveType():Promise<string>{
    return (await this.employeeLeaveType.textContent())?.trim() ?? "";
}

async getStatus():Promise<string>{
    return (await this.employeeStatus.textContent())?.trim() ?? "";
}

async clickLeaveList():Promise<void>{
    this.click(this.leaveList);
}



}