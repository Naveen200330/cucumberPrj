import {Given,When,Then} from "@cucumber/cucumber"
import { expect } from "@playwright/test"

import {  loginPage } from "../pages/loginPage"
import { configManager } from "../config/configManager"


let loginPageinstance:loginPage;

Given(":user is on orangeHrm login page", async function(){

    await this.page.goto(configManager.baseUrl,{waitUntil:"load",timeout:60000});
    loginPageinstance =new loginPage(this.page);

})
When(":user enter the username and password", async function (){

//   console.log("username:",configManager.userName);
//   console.log("Password:",configManager.password);

  await loginPageinstance.enterUserName(configManager.userName);
  await loginPageinstance.enterPassword(configManager.password);


})
When(":user click the login button", async function(){

    await loginPageinstance.clickLogin();

})
Then(":user navigate into dashboard page", async function(){

    await expect(this.page).toHaveURL(/dashboard/);

});