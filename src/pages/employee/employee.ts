import { Page,Locator } from "@playwright/test";
import { basclass } from "../basePage";


export class employeePage extends basclass{

 private readonly pimPage:Locator ;
 private readonly addEmployee:Locator ;
 private readonly employeeFirstName:Locator;
 private readonly employeeLastName:Locator;
 private readonly imageUpload:Locator;
 private readonly enableLoginCredentails:Locator;
 private readonly userNameField:Locator;
 private readonly passwordField:Locator;
 private readonly confirmPasswordField:Locator;
 private readonly saveButton:Locator;
 private readonly toastMessage:Locator;
 private readonly EmployeeIdTextBox:Locator;
 private readonly personalDetailEmployeeId:Locator;
 private readonly driverLicenseNo:Locator;
 private readonly licenseExpiryDate:Locator;
 private readonly nationalityDropdown:Locator;
 private readonly maritalStatusDropdown:Locator;
 private readonly dateOfBirth:Locator;
 private readonly genderButton:Locator;
 private readonly bloodGroup:Locator;
 private readonly employeeSaveButton:Locator;
 private readonly employeeCustomFieldSaveBiutton:Locator;



    constructor(page:Page){
        super(page)
        this.pimPage=this.page.locator("//span[text()='PIM']");
        this.addEmployee=this.page.locator("(//button[@type='button'])[5]");
        this.employeeFirstName=this.page.getByPlaceholder('First Name');
        this.employeeLastName=this.page.getByPlaceholder('Last Name');
        this.imageUpload=this.page.locator(".oxd-file-input");
        this.enableLoginCredentails=this.page.locator("[class='oxd-switch-input oxd-switch-input--active --label-right']");
        this.userNameField=this.page.locator("(//input[@class='oxd-input oxd-input--active'])[3]");
        this.passwordField=this.page.locator("[type='password']").nth(0);
        this.confirmPasswordField=this.page.locator("[type='password']").nth(1);
        this.saveButton=this.page.getByRole('button',{name:'Save'});
        this.toastMessage=this.page.locator(".oxd-toast--success");
        this.EmployeeIdTextBox=this.page.locator("//input[@class='oxd-input oxd-input--active']").nth(1);
        this.personalDetailEmployeeId=this.page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
        this.driverLicenseNo=this.page.locator("oxd-input oxd-input--active").nth(6);
        this.licenseExpiryDate=this.page.getByRole("textbox",{name:'yyyy-dd-mm'}).first();
        this.nationalityDropdown=this.page.locator("oxd-select-text-input").nth(0);
        this.maritalStatusDropdown=this.page.locator("oxd-select-text-input").nth(1);
        this.dateOfBirth=this.page.getByRole("textbox",{name:'yyyy-dd-mm'}).nth(1);
        this.genderButton=this.page.locator(`[type="radio"][value=${'value'}]`);
        this.bloodGroup=this.page.locator("oxd-select-text-input").nth(2);
        this.employeeSaveButton=this.page.locator("[type='submit']").nth(0);
        this.employeeCustomFieldSaveBiutton=this.page.locator("[type='submit']").nth(0);
        
    }
async clickPIM():Promise<void>{
 await this.click(this.pimPage);
}

async clickAddEmployer():Promise<void>{
    await this.click(this.addEmployee);
}

async enterEmployeeFirstName(EmployeeNameValue:string):Promise<void>{
    await this.fill(this.employeeFirstName,EmployeeNameValue);
}

async enterEmployeeLastName(EmployeeLastNameValue:string):Promise<void>{
    await this.fill(this.employeeLastName,EmployeeLastNameValue);
}

async imageUploadInput(filePath:string):Promise<void>{
    await this.fileUpload(this.imageUpload,filePath)
}

async enableLogin ():Promise<void>{
    await this.click(this.enableLoginCredentails);
}

async usernameInp(usernameInput:string):Promise<void>{
    await this.fill(this.userNameField,usernameInput);
}

async passwordInp(PasswordInput:string):Promise<void>{
    await this.fill(this.passwordField,PasswordInput);
}

async confirmPasswordInp(ConfirmPasswordInput:string):Promise<void>{
    await this.fill(this.confirmPasswordField,ConfirmPasswordInput);
}

async clickSaveButton():Promise<void>{
    await this.click(this.saveButton);
}

async waitForSuccessToast():Promise<void>{
    await this.waitForVisible(this.toastMessage);
}

async getToastMessage():Promise<string | null>{
   return await this.toastMessage.textContent();
}

async getEmployeeId():Promise<string>{
    const value=await this.EmployeeIdTextBox.inputValue();
    console.log("EmployeeId is",value);
    return value.trim();
}

async getDisplayedFirstName():Promise<string>{
    return (await this.employeeFirstName.inputValue()).trim();
}

async getDisplayedLastName():Promise<string>{
    return (await this.employeeLastName.inputValue()).trim();
}

async getDisplayedEmployeeId():Promise<string>{
    return (await this.personalDetailEmployeeId.inputValue()).trim();

}

async waitForFirstNameField():Promise<void>{
    this.employeeFirstName.waitFor({state:"visible"});
}

}
