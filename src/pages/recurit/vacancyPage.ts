import { basclass } from "../basePage";
import {Locator,Page,expect} from "@playwright/test";


export class vacancyPage extends basclass{

    private readonly recuritmentMenu:Locator;
    private readonly vacancyButton:Locator;
    private readonly vacancyName:Locator;
    private readonly addButton:Locator;
    private readonly JobTitleDropDown:Locator;
    private readonly description:Locator;
    private readonly hiringManager:Locator;
    private readonly Position:Locator;
    private readonly saveButton:Locator;
    private readonly toastMessage:Locator;

    constructor(page:Page){
        super(page)
        this.recuritmentMenu=page.getByRole('link',{name:"Recruitment"});
        this.vacancyButton=page.getByText("Vacancies");
        this.addButton=page.getByRole('button',{name:"Add"});
        this.vacancyName=page.locator(".oxd-input--active").nth(1);
        this.JobTitleDropDown=page.getByText("-- Select --");
        this.description=page.getByPlaceholder("Type description here");
        this.hiringManager=page.getByPlaceholder("Type for hints...");
        this.Position=page.locator(".oxd-input--active").nth(2);
        this.saveButton=page.getByRole('button',{name:"Save"});
        this.toastMessage=page.getByText("Successfully Saved");

        }

    async clickRecuritmentModule():Promise<void>{
        await this.click(this.recuritmentMenu);
    }

    async clickVacancy(): Promise<void> {
        await this.click(this.vacancyButton);
    }

    async clickAddButton():Promise<void>{
        await this.click(this.addButton);
    }

    async enterVacancyName(name:string):Promise<void>{
        await this.fill(this.vacancyName,name);
    }

    async selectDropdown(locator:any,value:string):Promise<void>{
        await this.click(locator);
        await this.page.getByRole('option',{name:value}).click();
    }

    async selectJobTitle(title:string):Promise<void>{
        await this.selectDropdown(this.JobTitleDropDown,title);
    }

    async enterDescription (value:string):Promise<void>{
        await this.fill(this.description,value);
    }

    async enterHiringManager(name:string):Promise<void>{
    await this.fill(this.hiringManager,name);
    const suggestion=this.page.locator(".oxd-autocomplete-dropdown").filter({hasText:name});
    await suggestion.waitFor({state:"visible"});
    await suggestion.click();
    }

    async enterPosition(position:string):Promise<void>{
        await this.fill(this.Position,position);
    }

    async clickSaveButton():Promise<void>{
        await this.click(this.saveButton);
    }

     async getToastMessage():Promise<string>{
    return (await this.toastMessage.textContent()) ?? "";
    }

    async getVacancyName(vacancyName:string):Promise<string>{
        const row=this.page.getByRole('row',{name:new RegExp(vacancyName)});
        return (await row.textContent())?? "";
    }
}