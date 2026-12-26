import { Given,When,Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { loginPage } from "../../pages/loginPage";
import { configManager } from "../../config/configManager";
import { employeePage } from "../../pages/employee/employee";
import { TestDataGenerator } from "../../utils/testData";
import { employeePersonalDetails,employeeNewPersonalDetails } from "../../data/testDatas";
import { employeeSer } from "../../services/employeeService";
import { scenarioContext } from "../../utils/scenarioContext";


let loginInstance:loginPage;
let employeeInstance:employeePage;
let employeeService:employeeSer;


const employeeData =TestDataGenerator.generateEmployeeDetails();

let employeeFirstName:string;
let employeeLastName:string;
let employeeId:string;

Given ("user logged in to orangeHrm page",async function (){

    await this.page.goto(configManager.baseUrl,{waitUntil:"load",timeout:60000});
        loginInstance =new loginPage(this.page);
    await loginInstance.enterUserName(configManager.userName);
    await loginInstance.enterPassword(configManager.password);
    await loginInstance.clickLogin();
    await expect(this.page).toHaveURL(/dashboard/);
    employeeInstance=new employeePage(this.page);
    employeeService=new employeeSer(employeeInstance);
});
When  ("user click the PIM",async function () {

    
    employeeInstance=new employeePage(this.page);

    await employeeInstance.clickPIM();
    
});
When ("user click the employee Add button",async function () {

    await employeeInstance.clickAddEmployer();
    
});
When ("user enter the employee details",async function () {

    const dataEmp= await employeeData;

    employeeFirstName=`${dataEmp.firstName},${'w'}`;
    employeeLastName=`${dataEmp.lastName},${'w'}`;


    await employeeInstance.enterEmployeeFirstName(employeeFirstName);
    await employeeInstance.enterEmployeeLastName(employeeLastName);
    await employeeInstance.imageUploadInput("/image/batman_shadow.jpg");
    
});
When  ("user enable the login credentails",async function () {

    await employeeInstance.enableLogin();
    //await this.page.pause();
});
When ("user enter the login details",async function () {

    await employeeInstance.usernameInp((await employeeData).username);
    await employeeInstance.passwordInp((await employeeData).Password);
    await employeeInstance.confirmPasswordInp((await employeeData).Password);
    
});
When ("User Save the enmployee",async function () {
    await employeeInstance.clickSaveButton();
    console.log("Save button is clicked");
    
});
Then ("employee added successfully",async function () {
    const toastMsg= await employeeInstance.getToastMessage();
     expect(toastMsg).toContain("Successfully Saved");
    await employeeInstance.waitForFirstNameField();
    employeeId= await employeeInstance.getEmployeeId();
    // const actualFirstName=await employeeInstance.getDisplayedFirstName();
    // const actualLastName=await employeeInstance.getDisplayedLastName();
    const actualEmployeeId=await employeeInstance.getDisplayedEmployeeId();

    // console.log("actual First Name is",actualFirstName);
    // console.log("actual Last Name is",actualLastName);
    // console.log("actual Employee Id is",actualEmployeeId);
    // console.log("Expected First Name is",employeeFirstName);
    // console.log("Expected Last Name is",employeeLastName);
    // console.log("Expected Employee Id is",employeeId);

    //  expect(actualFirstName).toBe(employeeFirstName);
    //  expect(actualLastName).toBe(employeeLastName);
     expect(actualEmployeeId).toBe(employeeId);


});

When ("user enter employee personal details",async function () {
 
    await employeeInstance.driverLicenseInp(employeePersonalDetails.driverLicenseNumber);
    await employeeInstance.licenseExpiryDateInp(employeePersonalDetails.licenseExipryDate);
    await employeeInstance.selectNationality(employeePersonalDetails.nationality);
    await employeeInstance.selectMaritalStatus(employeePersonalDetails.maritalStatus);
    await employeeInstance.dateOfBirthInp(employeePersonalDetails.dateOfBirth);
    await employeeInstance.selectGender(employeePersonalDetails.gender);
    await employeeInstance.employeeSaveBtn();
    await employeeInstance.selectBloodType(employeePersonalDetails.bloodType);
    await employeeInstance.employeeCustomFieldSaveBtn();
    
})

When("user search the employee using employeeId",async function () {

    await employeeInstance.clickPIM();
    await employeeInstance.employeeListIdTextBox(employeeId);
    await employeeInstance.employeeListSaveButton();
    

})

Then ("user validate the expectedEmployeeId and actualEmployeeId",async function () {
     
    //await this.page.pause();
    const actId=await employeeInstance.actualEmployeeListID(employeeId);
    console.log(actId);
    expect (actId).toBe(employeeId);
    
})

When("user delete the employee",async function () {

    await employeeInstance.deleteEmployee();
    await employeeInstance.confirmDeleteEmployee();
    await this.page.waitForTimeout(2000);
    
})

When("user search the deleted employee again",async function () {

   await employeeInstance.employeeListIdTextBox(employeeId);
})


Then("user validate the employee is actually deleted",async function () {

    const idExist=await employeeInstance.validateEmployeeDeleted();
    expect (idExist).toBeFalsy();
    
})

When ("user click the edit icon",async function () {
    await employeeInstance.editemployee();
    await this.page.waitForTimeout(3000);
    
})

When ("user enter the new driving license number",async function () {

    await employeeInstance.waitForFirstNameField();
    await employeeInstance.updateLicenseNumber(employeeNewPersonalDetails.nDriverLicenseNumber);
 
    
})

When ("user save the personal details",async function () {

    
    await employeeInstance.employeeSaveBtn();
    await this.page.waitForTimeout(2000);
})

Then ("user validate the updated driver license number is present",async function () {
    
    //await employeeInstance.waitForFirstNameField();
    const newLicense=await employeeInstance.validateNewLicenseNumber();
    console.log(`newlicense is ${newLicense} and expected is ${employeeNewPersonalDetails.nDriverLicenseNumber}`);
    expect (newLicense).toBe(employeeNewPersonalDetails.nDriverLicenseNumber)
    
})

When ("user add the employee",async function () {
   this.scenarioContext.employeeData=await TestDataGenerator.generateEmployeeDetails();
   console.log(this.scenarioContext.employeeData.firstName);
   this.scenarioContext.employeeID=await employeeService.createEmployee(this.scenarioContext.employeeData);
   console.log("employee id from service",this.scenarioContext.employeeID);
   //await this.page.pause();
  // await this.page.waitForTimeout(5000);
    
})


