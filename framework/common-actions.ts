import { Page, expect } from '@playwright/test';

export class CommonActions {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async waitForPageLoad(timeout: number = 30000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  async clearField(locator: any) {
    await locator.clear();
  }

  async fillField(locator: any, value: string) {
    await locator.clear();
    await locator.fill(value);
  }

  async clickElement(locator: any) {
    await locator.click();
  }

  async verifyElementVisible(locator: any, timeout: number = 5000) {
    await expect(locator).toBeVisible({ timeout });
  }

  async verifyElementHidden(locator: any) {
    await expect(locator).toBeHidden();
  }

  async verifyElementText(locator: any, expectedText: string) {
    await expect(locator).toHaveText(expectedText);
  }

  async verifyElementValue(locator: any, expectedValue: string) {
    await expect(locator).toHaveValue(expectedValue);
  }

  async verifyCurrentUrl(expectedUrlPattern: string | RegExp) {
    await expect(this.page).toHaveURL(expectedUrlPattern);
  }

  async verifyPageTitle(expectedTitle: string) {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  async scrollToElement(locator: any) {
    await locator.scrollIntoViewIfNeeded();
  }

  async waitForElement(locator: any, timeout: number = 10000) {
    await locator.waitFor({ timeout });
  }

  async getElementText(locator: any): Promise<string> {
    return await locator.textContent();
  }

  async getElementValue(locator: any): Promise<string> {
    return await locator.inputValue();
  }

  async isElementVisible(locator: any): Promise<boolean> {
    try {
      await expect(locator).toBeVisible({ timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }

  async refreshPage() {
    await this.page.reload();
    await this.waitForPageLoad();
  }

  async navigateBack() {
    await this.page.goBack();
    await this.waitForPageLoad();
  }

  async navigateForward() {
    await this.page.goForward();
    await this.waitForPageLoad();
  }
}