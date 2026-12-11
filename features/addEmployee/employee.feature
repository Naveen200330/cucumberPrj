Feature: And Emplyoee functionality

Scenario: Emplyoee Add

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