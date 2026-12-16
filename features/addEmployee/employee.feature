Feature: Emplyoee functionality

#Scenario: Emplyoee Add

Given user logged in to orangeHrm page
When  user click the PIM 
And user click the employee Add button
And user enter the employee details
And  user enable the login credentails
And user enter the login details
And User Save the enmployee 
Then employee added successfully
And user enter employee personal details



#Scenario:Search Emplyoee 

Given user logged in to orangeHrm page
When  user click the PIM 
And user click the employee Add button
And user enter the employee details
And  user enable the login credentails
And user enter the login details
And User Save the enmployee 
Then employee added successfully
And user enter employee personal details
When user search the employee using employeeId 
And user validate the expectedEmployeeId and actualEmployeeId

#Scenario:Delete Emplyoee 

Given user logged in to orangeHrm page
When  user click the PIM 
And user click the employee Add button
And user enter the employee details
And  user enable the login credentails
And user enter the login details
And User Save the enmployee 
Then employee added successfully
And user enter employee personal details
When user search the employee using employeeId 
And user delete the employee
And user search the deleted employee again
Then user validate the employee is actually deleted


#Scenario:Edit Emplyoee 

Given user logged in to orangeHrm page
#When  user click the PIM 
#And user click the employee Add button
#And user enter the employee details
#And  user enable the login credentails
#And user enter the login details
#And User Save the enmployee 
#Then employee added successfully
And user add the employee
Then employee added successfully
And user enter employee personal details

When user search the employee using employeeId 
And user click the edit icon
And user enter the new driving license number
And user save the personal details

When user search the employee using employeeId 
And user click the edit icon 
Then user validate the updated driver license number is present

