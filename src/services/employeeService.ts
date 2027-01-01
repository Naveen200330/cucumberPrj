import { employeePage } from "../pages/employee/employee";
import { employeeData } from "../interfaces/employeeData";


export class employeeSer{


    constructor(private employeePage:employeePage){

    }

    async createEmployee(employeeData:employeeData):Promise<string>{
        await this.employeePage.clickPIM();
        await this.employeePage.clickAddEmployer();
        await this.employeePage.enterEmployeeFirstName((await employeeData).firstName);
        await this.employeePage.enterEmployeeLastName((await employeeData).lastName);
        await this.employeePage.imageUploadInput("/image/batman_shadow.jpg");
        await this.employeePage.enableLogin();
        await this.employeePage.usernameInp((await employeeData).username);
        await this.employeePage.passwordInp((await employeeData).Password);
        await this.employeePage.confirmPasswordInp((await employeeData).Password);
        let employeeId =this.employeePage.getEmployeeId();
        await this.employeePage.clickSaveButton();
        // const toastMsg= await this.employeePage.getToastMessage();
        // expect(toastMsg).toContain("Successfully Saved");
         await this.employeePage.waitForFirstNameField();

         return employeeId;


    }

}