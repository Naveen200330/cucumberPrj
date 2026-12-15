import { Browser,BrowserContext,Page } from "@playwright/test";
import {setWorldConstructor,World,IWorldOptions} from "@cucumber/cucumber";
import { scenarioContext } from "../utils/scenarioContext";

export class customWorld extends World{
    browser!:Browser;
    context!:BrowserContext;
    page!:Page;
    scenarioContext!:scenarioContext;

    constructor(options:IWorldOptions){
        super(options);
        this.scenarioContext=new scenarioContext();
    }

}
setWorldConstructor(customWorld);