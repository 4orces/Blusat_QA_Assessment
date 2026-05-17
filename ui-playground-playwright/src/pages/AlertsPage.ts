import { expect } from '@playwright/test';
import BasePage from './BasePage';

export default class AlertsPage extends BasePage {
  private static alertMessage = '';
  private static confirmMessage = '';
  private static promptMessage = '';

  async openPage(): Promise<void> {
    AlertsPage.alertMessage = '';
    AlertsPage.confirmMessage = '';
    AlertsPage.promptMessage = '';
    await this.open('/alerts');
  }

  async clickAlertButton(): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      AlertsPage.alertMessage = dialog.message();
      await dialog.accept();
    });
    await this.page.getByRole('button', { name: 'Alert' }).click();
  }

  async assertAlertHandled(): Promise<void> {
    expect(AlertsPage.alertMessage.length).toBeGreaterThan(0);
  }

  async clickConfirmButton(): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      AlertsPage.confirmMessage = dialog.message();
      await dialog.accept();
    });
    await this.page.getByRole('button', { name: 'Confirm' }).click();
  }

  async assertConfirmHandled(): Promise<void> {
    expect(AlertsPage.confirmMessage.length).toBeGreaterThan(0);
  }

  async clickPromptButton(text: string): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      AlertsPage.promptMessage = dialog.message();
      await dialog.accept(text);
    });
    await this.page.getByRole('button', { name: 'Prompt' }).click();
  }

  async assertPromptHandled(): Promise<void> {
    expect(AlertsPage.promptMessage.length).toBeGreaterThan(0);
  }
}
