import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameField = page.locator('[data-testid="username"], #username, input[name="username"], input[type="email"]');
    this.passwordField = page.locator('[data-testid="password"], #password, input[name="password"], input[type="password"]');
    this.loginButton = page.locator('[data-testid="login-button"], button:has-text("Login"), input[type="submit"][value="Login"]');
    this.rememberMeCheckbox = page.locator('[data-testid="remember-me"], input[name="remember"], input[type="checkbox"]');
    this.errorMessage = page.locator('[data-testid="error-message"], .error, .alert-error, .error-message');
  }

  async navigateToLoginPage() {
    await this.page.goto('/login');
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await expect(this.usernameField).toBeVisible();
    await expect(this.passwordField).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async enterUsername(username: string) {
    await this.usernameField.clear();
    await this.usernameField.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordField.clear();
    await this.passwordField.fill(password);
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async checkRememberMe() {
    await this.rememberMeCheckbox.check();
  }

  async uncheckRememberMe() {
    await this.rememberMeCheckbox.uncheck();
  }

  async login(username: string, password: string, rememberMe: boolean = false) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    
    if (rememberMe) {
      await this.checkRememberMe();
    }
    
    await this.clickLoginButton();
  }

  async verifyPasswordIsMasked() {
    const passwordType = await this.passwordField.getAttribute('type');
    expect(passwordType).toBe('password');
  }

  async verifyErrorMessageIsDisplayed() {
    await expect(this.errorMessage).toBeVisible();
  }

  async verifyUserRemainsOnLoginPage() {
    await expect(this.usernameField).toBeVisible();
    await expect(this.passwordField).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async verifyRememberMeIsChecked() {
    await expect(this.rememberMeCheckbox).toBeChecked();
  }

  async verifyRememberMeIsUnchecked() {
    await expect(this.rememberMeCheckbox).not.toBeChecked();
  }

  async verifyUsernameFieldValue(expectedValue: string) {
    await expect(this.usernameField).toHaveValue(expectedValue);
  }

  async verifyPasswordFieldIsEmpty() {
    await expect(this.passwordField).toHaveValue('');
  }

  async typePasswordCharacterByCharacter(password: string) {
    await this.passwordField.clear();
    await this.passwordField.focus();
    
    for (const char of password) {
      await this.passwordField.type(char, { delay: 100 });
      await this.verifyPasswordIsMasked();
    }
  }

  async selectPasswordText() {
    await this.passwordField.selectText();
  }
}