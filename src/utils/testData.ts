import { employeeData } from "../interfaces/employeeData";

export class TestDataGenerator{

    static async generateEmployeeDetails():Promise<employeeData>{

    
            const {faker}=await import ("@faker-js/faker");
        
        return{
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        username: faker.internet.username(),
        Password: "Admin@123"
        }

    
}
}