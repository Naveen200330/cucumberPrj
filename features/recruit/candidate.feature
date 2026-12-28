Feature: candidate Functionality

Scenario: create and shortlist candidate

Given user logged in to orangeHrm page
And user add the employee
Then employee added successfully

And user add thejJobTitle

And user navigates to vacancy page
And user create a new vacancy 

When user navigates to candidate page
And user create a new candidate
Then created candidate should be created successfully

And user shortlists the candidate
