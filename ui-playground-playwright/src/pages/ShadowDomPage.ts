import { expect } from '@playwright/test';
import BasePage from './BasePage';

export default class ShadowDomPage extends BasePage {
  async openPage(): Promise<void> {
    await this.open('/shadowdom');
  }

  async generateGuid(): Promise<void> {
    await this.page.locator('guid-generator').waitFor();
    await this.page.evaluate(() => {
      const generator = document.querySelector('guid-generator');
      const generateButton = generator?.shadowRoot?.querySelector('button');

      if (!(generateButton instanceof HTMLButtonElement)) {
        throw new Error('Generate button was not found in the guid-generator shadow root');
      }

      generateButton.click();
    });
  }

  async copyGuid(): Promise<void> {
    await this.page.locator('guid-generator').waitFor();
    await this.page.evaluate(() => {
      const generator = document.querySelector('guid-generator');
      const buttons = generator?.shadowRoot?.querySelectorAll('button');
      const copyButton = buttons?.[1];

      if (!(copyButton instanceof HTMLButtonElement)) {
        throw new Error('Copy button was not found in the guid-generator shadow root');
      }

      copyButton.click();
    });
  }

  async assertGuidFieldContainsValue(): Promise<void> {
    await expect
      .poll(async () =>
        this.page.evaluate(() => {
          const generator = document.querySelector('guid-generator');
          const input = generator?.shadowRoot?.querySelector('input');
          return input instanceof HTMLInputElement ? input.value : '';
        })
      )
      .not.toBe('');
  }
}
