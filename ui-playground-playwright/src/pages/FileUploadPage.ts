import path from 'path';
import { expect } from '@playwright/test';
import BasePage from './BasePage';

export default class FileUploadPage extends BasePage {
  async openPage(): Promise<void> {
    await this.open('/upload');
  }

  async uploadSampleFile(): Promise<void> {
    const filePath = path.resolve('test-data/sample-file.txt');
    const frameFileInput = this.page.frameLocator('iframe').locator('input[type="file"]').first();
    await frameFileInput.setInputFiles(filePath);
  }

  async assertFileUploaded(): Promise<void> {
    const frameFileInput = this.page.frameLocator('iframe').locator('input[type="file"]').first();
    await expect(frameFileInput).toHaveValue(/sample-file\.txt/);
  }
}
