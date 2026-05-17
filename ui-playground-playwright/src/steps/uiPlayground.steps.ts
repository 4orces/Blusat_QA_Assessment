import { Given, Then, When } from '@cucumber/cucumber';
import ClientSideDelayPage from '../pages/ClientSideDelayPage';
import DynamicTablePage from '../pages/DynamicTablePage';
import SampleAppPage from '../pages/SampleAppPage';
import ShadowDomPage from '../pages/ShadowDomPage';
import AlertsPage from '../pages/AlertsPage';
import FileUploadPage from '../pages/FileUploadPage';
import { CustomWorld } from '../support/world';

Given('I open the Client Side Delay page', async function (this: CustomWorld) {
  await new ClientSideDelayPage(this.page).openPage();
});

When('I click the client side delay button', async function (this: CustomWorld) {
  await new ClientSideDelayPage(this.page).clickDelayButton();
});

Then('the delayed client side data should be displayed', async function (this: CustomWorld) {
  await new ClientSideDelayPage(this.page).assertDelayedDataIsDisplayed();
});

Given('I open the Dynamic Table page', async function (this: CustomWorld) {
  await new DynamicTablePage(this.page).openPage();
});

Then('the Chrome CPU value in the table should match the yellow label', async function (this: CustomWorld) {
  await new DynamicTablePage(this.page).assertChromeCpuValueMatchesLabel();
});

Given('I open the Sample App page', async function (this: CustomWorld) {
  await new SampleAppPage(this.page).openPage();
});

When('I login with username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
  await new SampleAppPage(this.page).login(username, password);
});

Then('I should see a successful login message for {string}', async function (this: CustomWorld, username: string) {
  await new SampleAppPage(this.page).assertLoginSuccessful(username);
});

Given('I open the Shadow DOM page', async function (this: CustomWorld) {
  await new ShadowDomPage(this.page).openPage();
});

When('I generate a new GUID', async function (this: CustomWorld) {
  await new ShadowDomPage(this.page).generateGuid();
});

Then('the GUID field should contain a value', async function (this: CustomWorld) {
  await new ShadowDomPage(this.page).assertGuidFieldContainsValue();
});

Given('I open the Alerts page', async function (this: CustomWorld) {
  await new AlertsPage(this.page).openPage();
});

When('I click the alert button', async function (this: CustomWorld) {
  await new AlertsPage(this.page).clickAlertButton();
});

Then('the alert should be handled successfully', async function (this: CustomWorld) {
  await new AlertsPage(this.page).assertAlertHandled();
});

When('I click the confirm button', async function (this: CustomWorld) {
  await new AlertsPage(this.page).clickConfirmButton();
});

Then('the confirm dialog should be handled successfully', async function (this: CustomWorld) {
  await new AlertsPage(this.page).assertConfirmHandled();
});

When('I click the prompt button and enter {string}', async function (this: CustomWorld, text: string) {
  await new AlertsPage(this.page).clickPromptButton(text);
});

Then('the prompt dialog should be handled successfully', async function (this: CustomWorld) {
  await new AlertsPage(this.page).assertPromptHandled();
});

Given('I open the File Upload page', async function (this: CustomWorld) {
  await new FileUploadPage(this.page).openPage();
});

When('I upload a sample file', async function (this: CustomWorld) {
  await new FileUploadPage(this.page).uploadSampleFile();
});

Then('the file should be selected successfully', async function (this: CustomWorld) {
  await new FileUploadPage(this.page).assertFileUploaded();
});
