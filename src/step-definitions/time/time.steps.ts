import {Given,When,Then} from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { customWorld } from "../../world/customWorld";
import { timePage } from "../../pages/time/time";

let timeInstance:timePage;

When ("user navigates to Time module",async function () {

    timeInstance=new timePage(this.page);
    await timeInstance.clickTimeModule();
    
})

When ("user searches employee using employeename in time module",async function (this:customWorld) {
    const employee=`${this.scenarioContext.employeeData.firstName}`;
    await timeInstance.enterEmployeeName(employee);
        
})

When ("user click on view button",async function () {
    await timeInstance.clickViewButton();
})

When ("user click create a new Timesheet",async function () {
    await timeInstance.createTimeSheet();
})

When ("user submit the timesheet",async function () {

    await timeInstance.submitTimeSheet();
    
})

When ("user enters approval comments {string}",async function (comments:string) {

    await timeInstance.enterComment(comments);
    
})

When ("user approves the Timesheet",async function () {

    await timeInstance.clickApprove();
    await this.page.waitForTimeout(2000);
})

Then ("user validates the time details updated correctly",async function () {

  expect  (await timeInstance.validateStatusFor).toBeTruthy();
  expect  (await timeInstance.validateStatusMessage).toBeTruthy();
  await this.page.waitForTimeout(2000);
    
})

