import { vacancyPage } from "../pages/recurit/vacancyPage";


export class vacancyService {

    constructor(private vacancypage:vacancyPage){
  }

  async createVacancy(vacancyName:string,jobTitle:string,description:string,hiringManager:string,position:string,){


    await this.vacancypage.clickAddButton();
    await this.vacancypage.enterVacancyName(vacancyName);
    await this.vacancypage.selectJobTitle(jobTitle);
    await this.vacancypage.enterDescription(description);
    await this.vacancypage.enterHiringManager(hiringManager);
    await this.vacancypage.enterPosition(position);
    await this.vacancypage.clickSaveButton();

  }
}