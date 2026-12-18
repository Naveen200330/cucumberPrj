Feature: Admin functionality

Scenario: Add User

Given user logged in to orangeHrm page
And user add the employee
Then employee added successfully

When user navigate to admin module
And user click the add user button
And user fill the application user details  
And user click the save button

Then application user is created succesfully
And Check the created user available in users list