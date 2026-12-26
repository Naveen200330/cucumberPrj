import { jobTitlePage } from "../pages/admin/jobTitle";

export class jobTitleService {
    constructor(private jobTitlePage:jobTitlePage){     
    }
    
    async createJobTitle(JobTitleName:string,description:string,attachment:string,notes:string):Promise<void>{
     
    // await this.jobTitlePage.clickJobTitle();
     await this.jobTitlePage.addJobTitle();
     await this.jobTitlePage.enterJobTitleName(JobTitleName);
     await this.jobTitlePage.enterJobTitleDescription(description);
     await this.jobTitlePage.jobAttachement(attachment);
     await this.jobTitlePage.enterJobNotes(notes);
     await this.jobTitlePage.clickSaveButton();

    }

}