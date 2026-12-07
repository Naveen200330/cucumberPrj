import dotenv from "dotenv"

dotenv.config({

    path:".env.qa"

})

export class configManager{

 static get baseUrl(){
   return process.env.BASE_URL!;

}
static get userName(){
   return process.env.QA_USERNAME!;
}


static get password(){
   return process.env.QA_PASSWORD!;  

}

}