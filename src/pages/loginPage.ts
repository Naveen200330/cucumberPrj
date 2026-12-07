import {Page,Locator} from "@playwright/test"
import { basclass } from "./basePage"

export class loginPage extends basclass{
 
    private readonly usernameTextBox:Locator;
    private readonly passwordTextBox:Locator;
    private readonly loginButton:Locator;

constructor(page:Page){
    super(page);
    this.usernameTextBox=page.getByRole('textbox',{name: 'Username'});
    this.passwordTextBox=page.getByRole('textbox',{name: 'Password'});
    this.loginButton=page.getByRole('button',{name:'Login'})

}

async enterUserName(username:string):Promise<void>{
    await this.fill(this.usernameTextBox,username);
}

async enterPassword(password:string):Promise<void>{
    await this.fill(this.passwordTextBox,password)
}

async clickLogin():Promise<void>{
    await this.click(this.loginButton);
}

async login(username:string,password:string):Promise<void>{
    await this.enterUserName(username);
    await this.enterPassword(password);
    await this.clickLogin();
}

}