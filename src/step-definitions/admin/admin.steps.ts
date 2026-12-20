import { expect } from "@playwright/test";
import { Given,When,Then } from "@cucumber/cucumber";
import { adminPage } from "../../pages/admin/admin";
import { employeeSer } from "../../services/employeeService";
import { customWorld } from "../../world/customWorld";


let adminInstance:adminPage;


When("user navigate to admin module",async function (this:customWorld) {

    adminInstance=new adminPage(this.page);
    await adminInstance.clickAdmin();

})

When ("user click the add user button",async function () {

    await adminInstance.clickAddUser();
    
})

When ("user fill the application user details",async function (this:customWorld) {

    

     console.log("Complete Employee Data:", this.scenarioContext.employeeData);
    console.log("First Name:", this.scenarioContext.employeeData?.firstName);
    console.log("Username:", this.scenarioContext.employeeData?.username);
    console.log("Password:", this.scenarioContext.employeeData?.Password);


    await adminInstance.selectUserRole("Admin");
    await adminInstance.selectStatus("Enabled");
    await adminInstance.enterEmployeeName(this.scenarioContext.employeeData.firstName);
    await adminInstance.enterAppUsername(this.scenarioContext.employeeData.username+"w");
    await adminInstance.enterAppUserPassword(this.scenarioContext.employeeData.Password);
    await adminInstance.enterAppUserConfirmPassword(this.scenarioContext.employeeData.Password);

    
})

When ("user click the save button",async function () {
  await adminInstance.clickUserSaveButton();
 
    
})


Then ("application user is created succesfully",async function () {
 await expect (this.page).toHaveURL(/saveSystemUser/);
 
    
})

When ("Check the created user available in users list",async function (this:customWorld) {
 
    const employee=`${this.scenarioContext.employeeData.firstName}${this.scenarioContext.employeeData.lastName}`;
    const resut=await adminInstance.checkEmployeeName(employee);
    expect(resut).toBeTruthy();
 
    
})

When("user search the user using employeename details",async function (this:customWorld) {

    await adminInstance.enterEmployeeName(this.scenarioContext.employeeData.firstName);
    await adminInstance.userSearchButton();
    
})


Then ("matching employee should be displayed",async function () {
    const employee=`${this.scenarioContext.employeeData.firstName}${this.scenarioContext.employeeData.lastName}`;
    await adminInstance.validateUserDetails(employee);
    
})

When ("user search employee with status {string}",async function (status:string) {

    await adminInstance.selectStatus(status);
    await adminInstance.userSearchButton();
    
})

Then ("only enabled employee should be displayed",async function () {
    const status=await adminInstance.areAllEmployeeInStatus("Enabled");
    expect (status).toBeTruthy();
})