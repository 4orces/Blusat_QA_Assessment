import { Page } from 'playwright';

export default class BasePage {
  protected readonly page: Page;
  protected readonly baseUrl: string;

  constructor(page: Page, baseUrl = 'http://www.uitestingplayground.com') {
    this.page = page;
    this.baseUrl = baseUrl;
  }

  async open(path: string): Promise<void> {
    await this.page.goto(`${this.baseUrl}${path}`, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }
}
