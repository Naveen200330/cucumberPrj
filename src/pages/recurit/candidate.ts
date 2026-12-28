import { basclass } from "../basePage";
import {Locator,expect,Page} from "@playwright/test";

export class candidatePage extends basclass {

    private readonly candidatesButton:Locator;
    private readonly candidateAddButton:Locator;
    private readonly candidateFirstName:Locator;
    private readonly candidateLastName:Locator;
    private readonly vacancy:Locator;
    private readonly emailTextBox:Locator;
    private readonly mobileTextBox:Locator;
    private readonly resumeUpload:Locator;
    private readonly candidateNotes:Locator;
    private readonly saveButton:Locator;
    private readonly shortlistButton:Locator;

    constructor(page:Page){
        super(page)
        this.candidatesButton=page.getByText("Candidates");
        this.candidateAddButton=page.getByRole('button',{name:"Add"});
        this.candidateFirstName=page.getByPlaceholder("First Name");
        this.candidateLastName=page.getByPlaceholder("Last Name");
        this.vacancy=page.getByText("-- Select --");
        this.emailTextBox=page.getByRole('textbox',{name:"Type here"}).first();
        this.mobileTextBox=page.getByRole('textbox',{name:"Type here"}).nth(1);
        this.resumeUpload=page.getByRole('button',{name:"Choose File"});
        this.candidateNotes=page.getByRole('textbox',{name:"Type here"}).nth(2);
        this.saveButton=page.getByRole('button',{name:"Save"});
        this.shortlistButton=page.getByRole('button',{name:"Shortlist",exact:true});

    }

    async clickCandidatePage():Promise<void>{
        await this.click(this.candidatesButton);
    }

    async clickCandidateAddButton():Promise<void>{
        await this.click(this.candidateAddButton);
    }

    async enterCandidateFirstName(firstName:string):Promise<void>{
        await this.fill(this.candidateFirstName,firstName);
    }

     async enterCandidateLastName(lastName:string):Promise<void>{
        await this.fill(this.candidateLastName,lastName);
    }

    async selectDropdown(locator:any,value:string):Promise<void>{
        await this.click(locator);
        await this.page.getByRole('option',{name:value}).click();
    }

    async selectVacancy(name:string):Promise<void>{
        await this.selectDropdown(this.vacancy,name);
    }

    async enterEmail(email:string):Promise<void>{
        await this.fill(this.emailTextBox,email);
    }

    async enterMobile(mobile:string):Promise<void>{
        await this.fill(this.mobileTextBox,mobile);
    }

    async uploadResume(path:string):Promise<void>{
        await this.fileUpload(this.resumeUpload,path)
    }

    async enterCandidateNotes(note:string):Promise<void>{
        await this.fill(this.candidateNotes,note);
    }

    async clickSaveButton():Promise<void>{
        await this.click(this.saveButton);
    }

    async getToastMessage():Promise<string>{
       const toast= this.page.getByText("Successfully Saved");
       return (await toast.textContent())?.trim() ?? "" ;
    }

    async clickShortList():Promise<void>{
        await this.click(this.shortlistButton);
    }
}