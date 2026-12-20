import { basclass } from "../basePage";
import { Page,Locator,expect } from "@playwright/test";

export class adminPage extends basclass{
   

    private readonly adminButton:Locator;
    private readonly userAddButton:Locator;
    private readonly userRoleDropdown:Locator;
    private readonly statusDropdown:Locator;
    private readonly employeeNameTextBox:Locator;
    private readonly usernameTextBox:Locator;
    private readonly passwordTextBox:Locator;
    private readonly confirmPasswordTextBox:Locator;
    private readonly userSaveButton:Locator;
    private readonly employeeNameList:Locator;
    //private readonly statusChooser:Locator;
    //private readonly employeeNameChooser:Locator;
    private readonly searchButton:Locator;
    private readonly statusList:Locator;
   
   
    constructor(page:Page){
        super(page)
        this.adminButton=this.page.getByRole('link',{name:"Admin"}).first();
        this.userAddButton=this.page.getByRole('button',{name:'Add'});
        this.userRoleDropdown=this.page.getByText('-- Select --').first();
        this.statusDropdown=this.page.getByText('-- Select --').last();
        this.employeeNameTextBox=this.page.getByRole('textbox',{name:"Type for hints..."});
        this.usernameTextBox=this.page.locator("(//div[@class='oxd-input-group__label-wrapper']/ancestor::div//input)[3]");
        this.passwordTextBox=this.page.locator("(//div[@class='oxd-input-group__label-wrapper']/ancestor::div//input)[4]");
        this.confirmPasswordTextBox=this.page.locator("(//div[@class='oxd-input-group__label-wrapper']/ancestor::div//input)[5]");
        this.userSaveButton=this.page.getByRole('button',{name:"Save"});
        this.employeeNameList=this.page.locator("//div[@class='oxd-table-body']//div[@role='row']/div[@role='cell'][4]");
        //this.statusChooser=this.page.getByText("-- Select --").last();
        //this.employeeNameChooser=this.page.getByRole('textbox',{name:"Type for hints..."});
        this.searchButton=this.page.getByRole('button',{name:"Search"});
        this.statusList=this.page.locator("//div[@class='oxd-table-body']//div[@role='row']/div[@role='cell'][5]");

    }

async clickAdmin():Promise<void>{
    await this.click(this.adminButton);
}

async clickAddUser():Promise<void>{
    await this.click(this.userAddButton);
}

async selectDropdown(dropdown:any,value:string):Promise<void>{
    await this.click(dropdown);
    await this.page.locator(".oxd-select-dropdown").filter({hasText:value}).click();
}

async selectUserRole(role:string):Promise<void>{
    await this.selectDropdown(this.userRoleDropdown,role);
}

async selectStatus(status:string):Promise<void>{
    await this.selectDropdown(this.statusDropdown,status);
}

async enterEmployeeName(name:string):Promise<void>{
    console.log("Received employee name:", name);
    console.log("Employee textbox locator:", this.employeeNameTextBox);
    await this.fill(this.employeeNameTextBox,name);
    const suggestion=this.page.locator(".oxd-autocomplete-dropdown").filter({hasText:name});
    await suggestion.waitFor({state:"visible"});
    await suggestion.click();

}
async enterAppUsername(user:string):Promise<void>{
    await this.fill(this.usernameTextBox,user);
}

async enterAppUserPassword(password:string):Promise<void>{
    await this.fill(this.passwordTextBox,password);
}

async enterAppUserConfirmPassword(Cpassword:string):Promise<void>{
    await this.fill(this.confirmPasswordTextBox,Cpassword);
}

async clickUserSaveButton():Promise<void>{
    await this.click(this.userSaveButton);
}

async checkEmployeeName(employeeName:string):Promise<boolean>{

    await this.employeeNameList.first().waitFor({state:"visible"});
    
    const count=await this.employeeNameList.count();
    console.log(count);

    for (let i=0;i<count;i++){

        const text=await this.employeeNameList.nth(i).textContent();
        const cleanText=text?.replace(/\s+/g,'')
        

        //console.log(cleanText,employeeName);
    

        if (cleanText===employeeName){

         return true;
        }
 }   
     return false;

}

async userSearchButton():Promise<void>{
    await this.click(this.searchButton);

}

async validateUserDetails(employeeName:string):Promise<void>{
    const name=await this.employeeNameList.textContent();
    const clearName=name?.replace(/\s+/g,'')??'';
    expect (clearName).toBe(employeeName);
    console.log(`clearName: ${clearName} employeeName: ${employeeName}`);
   
}
async areAllEmployeeInStatus(status:string):Promise<boolean>{

    await this.statusList.first().waitFor({state:"visible"});

    const count=await this.statusList.count();

    for (let i=0;i<count;i++){
      const StatusValue = await this.statusList.nth(i).textContent();
      const StatusName=StatusValue?.replace(/\s+/g,'');

      if (StatusName!==status){
        
        return false
      }

    }

    return true;

}


}