Feature: login functionality

#Scenario: Successfull login

Given :user is on orangeHrm login page
When :user enter the username and password
And :user click the login button
Then :user navigate into dashboard page