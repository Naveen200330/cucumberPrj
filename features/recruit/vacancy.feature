Feature: Vacancy functionality

Scenario: : Create new Vacancy

Given user logged in to orangeHrm page
And user add the employee
Then employee added successfully

And user add thejJobTitle

And user navigates to vacancy page
And user create a new vacancy 
Then The newly created vacancy displayed in vacancy list