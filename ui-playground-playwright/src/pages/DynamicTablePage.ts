import { expect } from '@playwright/test';
import BasePage from './BasePage';

export default class DynamicTablePage extends BasePage {
  async openPage(): Promise<void> {
    await this.open('/dynamictable');
  }

  async getChromeCpuFromTable(): Promise<string> {
    const headers = await this.page.locator('[role="columnheader"]').allTextContents();
    const cpuColumnIndex = headers.findIndex((header) => header.trim() === 'CPU');

    if (cpuColumnIndex === -1) {
      throw new Error('CPU column was not found in the dynamic table');
    }

    const chromeRow = this.page.locator('[role="row"]').filter({ hasText: 'Chrome' }).first();
    const cells = chromeRow.locator('[role="cell"]');
    return (await cells.nth(cpuColumnIndex).innerText()).trim();
  }

  async getChromeCpuFromYellowLabel(): Promise<string> {
    const labelText = await this.page.locator('.bg-warning').innerText();
    return labelText.replace('Chrome CPU:', '').trim();
  }

  async assertChromeCpuValueMatchesLabel(): Promise<void> {
    const tableCpu = await this.getChromeCpuFromTable();
    const labelCpu = await this.getChromeCpuFromYellowLabel();
    expect(tableCpu).toBe(labelCpu);
  }
}
