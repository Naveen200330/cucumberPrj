Feature: :Jobtitle 

Scenario: create Jobtitle

Given user logged in to orangeHrm page
When user navigates to create jobtitle page
And user create new jobtitle with description and attachment
Then job title should be created successfully
And created job title deatails displayed in job title list