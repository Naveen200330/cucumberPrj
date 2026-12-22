import {Given,When,Then} from "@cucumber/cucumber";
import { leavePage } from "../../pages/leave/leave";
import { employeeSer } from "../../services/employeeService";
import { customWorld } from "../../world/customWorld";
import { expect } from "@playwright/test";

let leaveinstance:leavePage;

When("user navigates to add leave entitlements page",async function (){

    leaveinstance=new leavePage(this.page);
    await leaveinstance.clickLeaveButton();
    await leaveinstance.clickEntitlements();
    await leaveinstance.clickAddEntitlements();

})

Then("user add leave entitlement",async function (this:customWorld){

const employeeName=this.scenarioContext.employeeData.firstName;

   await leaveinstance.enterEmployeeName(employeeName);
   await leaveinstance.selectLeaveType("CAN - Bereavement");
   await leaveinstance.EnterEntitlementsNo("10");
   await leaveinstance.clickSaveEntitlements();
   await leaveinstance.comfirmEntitlments();


})

When("user navigates to assign leave page",async function (){

await leaveinstance.clickAssignLeave();

})

Then("user assigns leave",async function (this:customWorld){

const employeeName=this.scenarioContext.employeeData.firstName;

   await leaveinstance.enterEmployeeName(employeeName);
   await leaveinstance.selectLeaveType("CAN - Bereavement");
   await leaveinstance.enterFromDate("2026-22-12");
   await leaveinstance.enterComments("Leave");
   await leaveinstance.clickAssign();

   await this.page.waitForTimeout(4000);
   

})


When("user navigates to leavelist page",async function (){

 await leaveinstance.clickLeaveList();
 await this.page.waitForTimeout(4000);

})

When("user searches the assigned leave using employeename",async function (this:customWorld){

const employeeName=this.scenarioContext.employeeData.firstName;
await leaveinstance.enterEmployeeName(employeeName);
  
})


When ("user searches the assigned leave using status {string}",async function (status:string){

    await leaveinstance.selectLeaveWithStatus(status);
    await leaveinstance.selectLeaveWithStatus("Scheduled");

})

When ("user searches the assigned leave using leave type {string}",async function (leaveType:string){
   
    await leaveinstance.selectLeaveListLeaveType(leaveType);
    await leaveinstance.clickSearchButton();

})

When ("user validates the employeeName,Status and LeaveType in result",async function (this:customWorld){
   
    const employeeName=`${this.scenarioContext.employeeData.firstName}${this.scenarioContext.employeeData.lastName}`;
    const clearEmployeeName=employeeName.replace(/\s+/g,'');
    const employeeDisplayed=await leaveinstance.isEmployeeNameDisplayed();
    expect (employeeDisplayed).toBeTruthy;

    const empName=await leaveinstance.getEmployeeName();
    expect (empName).toBe(clearEmployeeName);

    const Status=await leaveinstance.getStatus();
    expect (Status).toContain("Taken");

    expect (await leaveinstance.getLeaveType()).toBe("CAN - Bereavement");
   
    await this.page.waitForTimeout(3000);


})



