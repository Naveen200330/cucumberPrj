import { candidatePage } from "../pages/recurit/candidate";

export class candidateService {

    constructor(private candidatepage:candidatePage){

    }

    async createCandidate (firstname:string,lastname:string,vacancy:string,resume:string,email:string,mobile:string,notes:string):Promise<void>
    {
    await this.candidatepage.clickCandidateAddButton();
    await this.candidatepage.enterCandidateFirstName(firstname);
    await this.candidatepage.enterCandidateLastName(lastname);
    await this.candidatepage.selectVacancy(vacancy);
    await this.candidatepage.enterEmail(email);
    await this.candidatepage.enterMobile(mobile);
    await this.candidatepage.uploadResume(resume);
    await this.candidatepage.enterCandidateNotes(notes);
    await this.candidatepage.clickSaveButton();
     

    }
}