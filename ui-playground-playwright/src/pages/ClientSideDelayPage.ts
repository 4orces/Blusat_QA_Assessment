import { expect } from '@playwright/test';
import BasePage from './BasePage';

export default class ClientSideDelayPage extends BasePage {
  async openPage(): Promise<void> {
    await this.open('/clientdelay');
  }

  async clickDelayButton(): Promise<void> {
    await this.page.getByRole('button', { name: 'Button Triggering Client Side Logic' }).click();
  }

  async assertDelayedDataIsDisplayed(): Promise<void> {
    await expect(this.page.getByText('Data calculated on the client side.')).toBeVisible({ timeout: 20000 });
  }
}
