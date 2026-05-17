import { expect } from '@playwright/test';
import BasePage from './BasePage';

export default class SampleAppPage extends BasePage {
  async openPage(): Promise<void> {
    await this.open('/sampleapp');
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.getByPlaceholder('User Name').fill(username);
    await this.page.getByPlaceholder('********').fill(password);
    await this.page.getByRole('button', { name: 'Log In' }).click();
  }

  async assertLoginSuccessful(username: string): Promise<void> {
    await expect(this.page.locator('#loginstatus')).toHaveText(`Welcome, ${username}!`);
  }
}
