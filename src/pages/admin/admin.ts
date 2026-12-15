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
    }

async clickAdmin():Promise<void>{
    await this.click(this.adminButton);
}



}