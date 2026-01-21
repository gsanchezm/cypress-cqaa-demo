# SauceDemo - Auth Scenario Outline

Given the user visits "{{baseUrl}}"
When SauceLab user submit credentials as "{{userKey}}"
Then "{{outcome}}" should happen with message "{{message}}"