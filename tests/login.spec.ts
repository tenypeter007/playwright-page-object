import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { DashboardPage } from '../pages/dashboard-page';
import { testData } from './testdata';

test.describe('User Login Tests', () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigateToLoginPage();
  });

  test('TC001: Verify user can login with valid credentials', async ({ page }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();

    // Step 2: Enter valid username
    await loginPage.enterUsername(testData.validCredentials.username);
    await loginPage.verifyUsernameFieldValue(testData.validCredentials.username);

    // Step 3: Enter valid password
    await loginPage.enterPassword(testData.validCredentials.password);
    await loginPage.verifyPasswordIsMasked();

    // Step 4: Click login button
    await loginPage.clickLoginButton();

    // Step 5: Verify dashboard is loaded
    await dashboardPage.waitForDashboardLoad();
    await dashboardPage.verifyDashboardIsLoaded();
    await dashboardPage.verifyUserSessionIsActive();
  });

  test('TC002: Verify login fails with invalid username', async ({ page }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();

    // Step 2: Enter invalid username
    await loginPage.enterUsername(testData.invalidCredentials.invalidUsername.username);

    // Step 3: Enter valid password
    await loginPage.enterPassword(testData.invalidCredentials.invalidUsername.password);
    await loginPage.verifyPasswordIsMasked();

    // Step 4: Click login button
    await loginPage.clickLoginButton();

    // Step 5: Verify error message is displayed
    await loginPage.verifyErrorMessageIsDisplayed();

    // Step 6: Verify user remains on login page
    await loginPage.verifyUserRemainsOnLoginPage();
  });

  test('TC003: Verify login fails with invalid password', async ({ page }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();

    // Step 2: Enter valid username
    await loginPage.enterUsername(testData.invalidCredentials.invalidPassword.username);

    // Step 3: Enter invalid password
    await loginPage.enterPassword(testData.invalidCredentials.invalidPassword.password);
    await loginPage.verifyPasswordIsMasked();

    // Step 4: Click login button
    await loginPage.clickLoginButton();

    // Step 5: Verify error message is displayed
    await loginPage.verifyErrorMessageIsDisplayed();

    // Step 6: Verify user remains on login page
    await loginPage.verifyUserRemainsOnLoginPage();
  });

  test('TC004: Verify login fails with empty username field', async ({ page }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();

    // Step 2: Leave username field empty - already empty by default
    await loginPage.verifyUsernameFieldValue('');

    // Step 3: Enter valid password
    await loginPage.enterPassword(testData.invalidCredentials.emptyUsername.password);
    await loginPage.verifyPasswordIsMasked();

    // Step 4: Click login button
    await loginPage.clickLoginButton();

    // Step 5: Verify error message is displayed
    await loginPage.verifyErrorMessageIsDisplayed();

    // Step 6: Verify user remains on login page
    await loginPage.verifyUserRemainsOnLoginPage();
  });

  test('TC005: Verify login fails with empty password field', async ({ page }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();

    // Step 2: Enter valid username
    await loginPage.enterUsername(testData.invalidCredentials.emptyPassword.username);

    // Step 3: Leave password field empty - already empty by default
    await loginPage.verifyPasswordFieldIsEmpty();

    // Step 4: Click login button
    await loginPage.clickLoginButton();

    // Step 5: Verify error message is displayed
    await loginPage.verifyErrorMessageIsDisplayed();

    // Step 6: Verify user remains on login page
    await loginPage.verifyUserRemainsOnLoginPage();
  });

  test('TC006: Verify login fails with both empty fields', async ({ page }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();

    // Step 2: Leave username field empty - already empty by default
    await loginPage.verifyUsernameFieldValue('');

    // Step 3: Leave password field empty - already empty by default
    await loginPage.verifyPasswordFieldIsEmpty();

    // Step 4: Click login button
    await loginPage.clickLoginButton();

    // Step 5: Verify error message is displayed
    await loginPage.verifyErrorMessageIsDisplayed();

    // Step 6: Verify user remains on login page
    await loginPage.verifyUserRemainsOnLoginPage();
  });

  test('TC007: Verify password masking functionality', async ({ page }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();

    // Step 2: Click on password field to focus
    await loginPage.passwordField.focus();

    // Step 3: Type password character by character
    await loginPage.typePasswordCharacterByCharacter(testData.passwordMaskingTest.password);

    // Step 4: Verify complete password is masked
    await loginPage.verifyPasswordIsMasked();

    // Step 5: Attempt to select password text
    await loginPage.selectPasswordText();
    await loginPage.verifyPasswordIsMasked();
  });

  test('TC008: Verify remember me functionality when checked', async ({ page, context }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();
    await loginPage.verifyRememberMeIsUnchecked();

    // Step 2: Enter valid username
    await loginPage.enterUsername(testData.validCredentials.username);

    // Step 3: Enter valid password
    await loginPage.enterPassword(testData.validCredentials.password);
    await loginPage.verifyPasswordIsMasked();

    // Step 4: Check remember me checkbox
    await loginPage.checkRememberMe();
    await loginPage.verifyRememberMeIsChecked();

    // Step 5: Click login button
    await loginPage.clickLoginButton();
    await dashboardPage.verifyDashboardIsLoaded();

    // Step 6: Close and reopen browser
    await page.close();
    const newPage = await context.newPage();
    const newLoginPage = new LoginPage(newPage);

    // Step 7: Navigate back to application
    await newLoginPage.navigateToLoginPage();
    // Note: Remember me functionality verification would depend on actual implementation
    // This could check if user is auto-logged in or if username is pre-filled
  });

  test('TC009: Verify remember me functionality when unchecked', async ({ page, context }) => {
    // Step 1: Navigate to login page - done in beforeEach
    await loginPage.waitForPageLoad();
    await loginPage.verifyRememberMeIsUnchecked();

    // Step 2: Enter valid username
    await loginPage.enterUsername(testData.validCredentials.username);

    // Step 3: Enter valid password
    await loginPage.enterPassword(testData.validCredentials.password);
    await loginPage.verifyPasswordIsMasked();

    // Step 4: Ensure remember me remains unchecked
    await loginPage.verifyRememberMeIsUnchecked();

    // Step 5: Click login button
    await loginPage.clickLoginButton();
    await dashboardPage.verifyDashboardIsLoaded();

    // Step 6: Close and reopen browser
    await page.close();
    const newPage = await context.newPage();
    const newLoginPage = new LoginPage(newPage);

    // Step 7: Navigate back to login page
    await newLoginPage.navigateToLoginPage();
    await newLoginPage.verifyUsernameFieldValue('');
    await newLoginPage.verifyPasswordFieldIsEmpty();
  });
});