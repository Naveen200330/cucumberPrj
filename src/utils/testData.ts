export class TestDataGenerator{

    static async generateEmployeeDetails(){

    
            const {faker}=await import ("@faker-js/faker");
        
        return{
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        username: faker.internet.username(),
        Password: "Admin@123"
        }

    
}
}