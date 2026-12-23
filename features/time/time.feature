Feature: Time Functionality

Scenario: Add Timesheet for employee

Given user logged in to orangeHrm page
And user add the employee
Then employee added successfully

When user navigates to Time module
And user searches employee using employeename in time module
And user click on view button
And user click create a new Timesheet
And user submit the timesheet
And user enters approval comments "Oditan"
And user approves the Timesheet

Then user validates the time details updated correctly