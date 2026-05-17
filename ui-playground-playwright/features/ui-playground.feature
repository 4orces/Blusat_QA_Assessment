Feature: UI Testing Playground functionality
  As a QA automation engineer
  I want to automate selected UI Testing Playground features
  So that I can validate the application behavior using Playwright, TypeScript, POM, and BDD

  Scenario: Validate Client Side Delay
    Given I open the Client Side Delay page
    When I click the client side delay button
    Then the delayed client side data should be displayed

  Scenario: Validate Dynamic Table Chrome CPU value
    Given I open the Dynamic Table page
    Then the Chrome CPU value in the table should match the yellow label

  Scenario: Validate Sample App successful login
    Given I open the Sample App page
    When I login with username "Kadri" and password "pwd"
    Then I should see a successful login message for "Kadri"

  Scenario: Validate Shadow DOM GUID generation
    Given I open the Shadow DOM page
    When I generate a new GUID
    Then the GUID field should contain a value

  Scenario: Validate JavaScript alert
    Given I open the Alerts page
    When I click the alert button
    Then the alert should be handled successfully

  Scenario: Validate JavaScript confirm dialog
    Given I open the Alerts page
    When I click the confirm button
    Then the confirm dialog should be handled successfully

  Scenario: Validate JavaScript prompt dialog
    Given I open the Alerts page
    When I click the prompt button and enter "Playwright Test"
    Then the prompt dialog should be handled successfully

  Scenario: Validate File Upload
    Given I open the File Upload page
    When I upload a sample file
    Then the file should be selected successfully
