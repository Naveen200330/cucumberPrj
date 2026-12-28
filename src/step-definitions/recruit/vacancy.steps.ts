import {expect} from "@playwright/test";
import { When,Then } from "@cucumber/cucumber";
import { jobTitlePage } from "../../pages/admin/jobTitle";
import { jobTitleService } from "../../services/jobTitleService";
import { vacancyPage } from "../../pages/recurit/vacancyPage";
import { vacancyService } from "../../services/vacancyService";
import { customWorld } from "../../world/customWorld";

let jobTitleSer:jobTitleService;
let jobTitleInstance:jobTitlePage;
let vacancySer:vacancyService;
let vacancyInstance:vacancyPage;

When ("user add thejJobTitle",async function(this:customWorld){
   
    jobTitleInstance=new jobTitlePage(this.page);
    jobTitleSer=new jobTitleService(jobTitleInstance);

    await jobTitleInstance.clickJobTitle();
    await this.page.waitForTimeout(2000);


    const jobTitle=`SDET ${Date.now()}`;
    const jobDescription='Automation Testing----------';
    const jobattachment="/job_information.txt";
    const JobNote="poratam";

    await jobTitleSer.createJobTitle(jobTitle,jobDescription,jobattachment,JobNote);
    this.scenarioContext.jobTitle=jobTitle;   
    const toast=await jobTitleInstance.getToastMessage();
    expect (toast).toContain("Successfully Saved");

})

When ("user navigates to vacancy page",async function(){

    vacancyInstance=new vacancyPage(this.page);
    vacancySer=new vacancyService(vacancyInstance);

    await vacancyInstance.clickRecuritmentModule();
    await vacancyInstance.clickVacancy();


})

When ("user create a new vacancy",async function(this:customWorld){

    console.log(this.scenarioContext.employeeData.firstName);

    const vacancyName=`Need 50 members for experienced QA${Date.now()}`;
    const jobTitle=this.scenarioContext.jobTitle;
    const description="AI based SDET";
    const hiringManager=this.scenarioContext.employeeData.firstName;
    const jobPosition="50";

    console.log(hiringManager);

     await vacancySer.createVacancy(vacancyName,jobTitle,description,hiringManager,jobPosition);

    this.scenarioContext.vacancyName=vacancyName;

    await this.page.waitForTimeout(2000);


})

Then ("The newly created vacancy displayed in vacancy list",async function(this:customWorld){
   
    const vacancyName= this.scenarioContext.vacancyName;
    console.log(vacancyName);
    await vacancyInstance.clickVacancy();

   const row= await vacancyInstance.getVacancyName(vacancyName);
    expect(row).toContain(vacancyName);

})

