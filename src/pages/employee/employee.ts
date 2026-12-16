import { Page,Locator, expect } from "@playwright/test";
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
 private readonly bloodGroup:Locator;
 private readonly employeeSaveButton:Locator;
 private readonly employeeCustomFieldSaveButton:Locator;
 private readonly employeeIdSearchbox:Locator;
 private readonly employeeSearchSave:Locator;
 private readonly listedEmployeeId:Locator;
 private readonly deleteButton:Locator;
 private readonly confirmDelete:Locator;
 private readonly searchResultRow:Locator;
 private readonly editbutton:Locator;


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
        this.driverLicenseNo=this.page.locator('//label[text()="Driver\'s License Number"]//ancestor::div[contains(@class,"oxd-input-group")]//input');
        //this.driverLicenseNo = this.page.locator(".oxd-input-group").filter({ hasText: "Driver's License Number" }).locator("input");
        this.licenseExpiryDate=this.page.getByRole("textbox",{name:'yyyy-dd-mm'}).first();
        this.nationalityDropdown=this.page.locator("//div[@class='oxd-select-text-input']").nth(0);
        this.maritalStatusDropdown=this.page.locator("//div[@class='oxd-select-text-input']").nth(1);
        this.dateOfBirth=this.page.getByRole("textbox",{name:'yyyy-dd-mm'}).nth(1);
        this.bloodGroup=this.page.locator("//div[@class='oxd-select-text-input']").nth(2);
        this.employeeSaveButton=this.page.locator("[type='submit']").nth(0);
        this.employeeCustomFieldSaveButton=this.page.locator("[type='submit']").nth(1);
        this.employeeIdSearchbox=this.page.locator("(//div[@class='oxd-input-group oxd-input-field-bottom-space']//input)[2]");
        this.employeeSearchSave=this.page.getByRole('button',{name:"Search"});
        this.listedEmployeeId=this.page.locator(".oxd-table-card [role='cell']").nth(1);
        this.deleteButton=this.page.locator("[class='oxd-icon bi-trash']").first();
        this.confirmDelete=this.page.getByRole("button",{name: 'Yes, Delete'});
        this.searchResultRow=this.page.locator(".oxd-table-card");
        this.editbutton=this.page.locator("[class='oxd-icon bi-pencil-fill']").first();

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

async driverLicenseInp(licenseNumber:string):Promise<void>{
    await this.click(this.driverLicenseNo);
    await this.fill(this.driverLicenseNo,licenseNumber);
}

async licenseExpiryDateInp(licenseExpDate:string):Promise<void>{
    await this.fill(this.licenseExpiryDate,licenseExpDate);
}

async selectNationality(nationName:string):Promise<void>{
    await this.click(this.nationalityDropdown);
    await this.page.getByRole('option', { name: `${nationName}` }).click();
    //await this.page.getByText(`"${nationName}"`).click();

}
async selectMaritalStatus(maritalStatus:string):Promise<void>{
    await this.click(this.maritalStatusDropdown);
    await this.page.getByRole('option', { name: `${maritalStatus}` }).click();

}
  
async dateOfBirthInp(dob:string):Promise<void>{
    await this.fill(this.dateOfBirth,dob);
}

async selectGender(gender:string):Promise<void>{
  const value=gender.toLowerCase()==="male" ? "1":"2";
  //await this.page.locator(`[type="radio"][value="${value}"]`).check();
  await this.page.locator(`[type="radio"][value="${value}"]`).click({force:true});

}

async selectBloodType(bloodType:string):Promise<void>{
    await this.click(this.bloodGroup);
    await this.page.getByRole('option', { name: `${bloodType}` }).click();
    //await this.page.getByText(`"${bloodType}"`).click();

}

async employeeSaveBtn():Promise<void>{
    await this.click(this.employeeSaveButton);
}

async employeeCustomFieldSaveBtn():Promise<void>{
    await this.click(this.employeeCustomFieldSaveButton);
}

async employeeListIdTextBox(empID:string):Promise<void>{
    await this.fill(this.employeeIdSearchbox,empID);
}

async employeeListSaveButton():Promise<void>{
    await this.click(this.employeeSearchSave);
}

async actualEmployeeListID(epId:string):Promise<string>{
  await expect (this.listedEmployeeId).toHaveText(epId)
  const actualId= this.listedEmployeeId.textContent();
  return (await actualId)?.trim() ?? "";
}

async deleteEmployee():Promise<void>{
    await this.click(this.deleteButton);
}

async confirmDeleteEmployee():Promise<void>{
    await this.click(this.confirmDelete);
}

async validateEmployeeDeleted():Promise<boolean>{
    const count=await this.searchResultRow.count();
    return count > 0;
}

async editemployee():Promise<void>{
    await this.click(this.editbutton);
}

async updateLicenseNumber(newLicense:string):Promise<void>{
    await this.clear(this.driverLicenseNo);
    await this.fill(this.driverLicenseNo,newLicense);
}
  
async validateNewLicenseNumber():Promise<string>{
    const newLicense=await this.driverLicenseNo.inputValue();
    return newLicense.trim();
}
 
}
