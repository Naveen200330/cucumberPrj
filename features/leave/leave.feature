Feature: leave Functionality

Scenario: add leave for employees
 
Given user logged in to orangeHrm page
And user add the employee
Then employee added successfully

When user navigates to add leave entitlements page
And user add leave entitlement

And user navigates to assign leave page
And user assigns leave

And user navigates to leavelist page
And user searches the assigned leave using employeename
And user searches the assigned leave using "Taken"
And user searches the assigned leave using "CAN - Bereavement"