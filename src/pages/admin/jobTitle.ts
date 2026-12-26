import { basclass } from "../basePage";
import { Locator,expect,Page } from "@playwright/test";

export class jobTitlePage extends basclass{
    
private readonly adminButton:Locator;
private readonly jobButton:Locator;
private readonly newJobTitle:Locator;
private readonly addJobTile:Locator;
private readonly jobTitleTextbox:Locator;
private readonly jobDescriptiontextBox:Locator;
private readonly attachment:Locator;
private readonly jobNotes:Locator;
private readonly saveButton:Locator;
private readonly JobList:Locator;
private readonly jobToastMessage:Locator;

   
    constructor(page:Page){
        super(page);
        this.adminButton=page.getByText("Admin").first();
        this.jobButton=page.getByText("Job ");
        this.newJobTitle=page.getByRole('menuitem',{name:"Job Titles"});
        this.addJobTile=page.getByRole('button',{name:"Add"});
        this.jobTitleTextbox=page.locator(".oxd-input").last();
        this.jobDescriptiontextBox=page.getByRole('textbox',{name:"Type description here"});
        this.attachment=page.getByRole('button',{name:"Choose File"});
        this.jobNotes=page.getByRole('textbox',{name:"Add note"});
        this.saveButton=page.getByRole('button',{name:"Save"});
        this.JobList=page.locator("//div[@class='oxd-table-card']/div/div[2]");
        this.jobToastMessage=page.getByText("Successfully Saved");

    }

    async clickJobTitle():Promise<void>{
        await this.click(this.adminButton);
        await this.click(this.jobButton);
        await this.click(this.newJobTitle);
    }

    async addJobTitle():Promise<void>{
        await this.click(this.addJobTile)
    }

    async enterJobTitleName(name:string):Promise<void>{
        await this.fill(this.jobTitleTextbox,name);
    }

    async  enterJobTitleDescription(name:string):Promise<void>{
        await this.fill(this.jobDescriptiontextBox,name);
    }

    async jobAttachement(file:string):Promise<void>{
       await this.fileUpload(this.attachment,file);
    }

    async enterJobNotes(note:string):Promise<void>{
        await this.fill(this.jobNotes,note);
    }
  
    async clickSaveButton():Promise<void>{
        await this.click(this.saveButton);
    }

    async getToastMessage():Promise<string>{
        return (await this.jobToastMessage.textContent()) ?? "";
    }

    async getJobTitle(jobTitle:string):Promise<string>{
        const row= this.page.getByRole('row',{name: new RegExp(jobTitle)});
        return (await row.textContent() ??  "");
        

    }

}