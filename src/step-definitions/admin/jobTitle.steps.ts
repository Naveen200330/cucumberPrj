import { jobTitleService } from "../../services/jobTitleService";
import {expect,Page} from "@playwright/test";
import {When,Then} from "@cucumber/cucumber";
import { customWorld } from "../../world/customWorld";
import { jobTitlePage } from "../../pages/admin/jobTitle";


let jobTitleInstance:jobTitlePage;
let jobTitleSer:jobTitleService;

When("user navigates to create jobtitle page",async function(){
  
    jobTitleInstance=new jobTitlePage(this.page);
    jobTitleSer=new jobTitleService(jobTitleInstance);
    await jobTitleInstance.clickJobTitle();
    await this.page.waitForTimeout(2000);

})

When("user create new jobtitle with description and attachment",async function(this:customWorld){

    const jobTitle=`SDET ${Date.now()}`;
    const jobDescription='Automation Testing----------';
    const jobattachment="/job_information.txt";
    const JobNote="poratam";

   await jobTitleSer.createJobTitle(jobTitle,jobDescription,jobattachment,JobNote);
   this.scenarioContext.jobTitle=jobTitle;   
    
})

When("job title should be created successfully",async function(){

   const message= await jobTitleInstance.getToastMessage();
   expect (message).toContain("Successfully Saved");
    
})

Then("created job title deatails displayed in job title list",async function(this:customWorld){
    console.log(this.scenarioContext.jobTitle);
     const jobTitle=this.scenarioContext.jobTitle; 
     const title=await jobTitleInstance.getJobTitle(jobTitle);
     expect (title).toContain(jobTitle);
    
})