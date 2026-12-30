import { When,Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { customWorld } from "../../world/customWorld";
import { candidatePage } from "../../pages/recurit/candidate";
import { candidateService } from "../../services/candidateService";
import { appConstants } from "../../constants/appConstants";

let candidateInstance:candidatePage;
let candidateSer:candidateService;

When("user navigates to candidate page",async function (){

    candidateInstance=new candidatePage(this.page);
    candidateSer=new candidateService(candidateInstance);

    await candidateInstance.clickCandidatePage();

})

When("user create a new candidate",async function (this:customWorld){

    const vacancyName=this.scenarioContext.vacancyName;
    console.log(vacancyName);

    await candidateSer.createCandidate(
        "Navsway",
        "N",
        vacancyName,
        "/resume.txt",
        "abcs@gmail.com",
        "9723434864",
        "ena valka da"
    )
    //await this.page.pause();
})

Then("created candidate should be created successfully",async function (){

    const toast=await candidateInstance.getToastMessage();
    expect (toast).toContain(appConstants.success_Toast);

})

When("user shortlists the candidate",async function (){

    await candidateInstance.clickShortList();

})