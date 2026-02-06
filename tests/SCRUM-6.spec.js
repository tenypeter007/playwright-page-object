const { test, expect } = require('@playwright/test');

test.describe('User Login Test Suite', () => {
  const LOGIN_URL = 'https://example.com/login';
  
  // Common selectors
  const SELECTORS = {
    usernameField: '[data-testid="username"], input[name="username"], input[type="email"]',
    passwordField: '[data-testid="password"], input[name="password"], input[type="password"]',
    loginButton: '[data-testid="login-button"], button[type="submit"], button:has-text("Login")',
    rememberMeCheckbox: '[data-testid="remember-me"], input[name="remember"], input[type="checkbox"]',
    errorMessage: '[data-testid="error-message"], .error-message, .alert-error',
    dashboardContent: '[data-testid="dashboard"], .dashboard, h1:has-text("Dashboard")'
  };

  test.beforeEach(async ({ page }) => {
    // Navigate to login page before each test
    await page.goto(LOGIN_URL);
  });

  test('TC001 - Verify user can login with valid credentials', async ({ page }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Enter valid username in the username field
    await page.locator(SELECTORS.usernameField).fill('testuser@example.com');
    await expect(page.locator(SELECTORS.usernameField)).toHaveValue('testuser@example.com');

    // Step 3: Enter valid password in the password field
    await page.locator(SELECTORS.passwordField).fill('ValidPass123!');
    // Verify password is masked (input type should be password)
    await expect(page.locator(SELECTORS.passwordField)).toHaveAttribute('type', 'password');

    // Step 4: Click the Login button
    await page.locator(SELECTORS.loginButton).click();

    // Step 5: Verify dashboard page is loaded
    await expect(page).toHaveURL(/.*dashboard.*/);
    await expect(page.locator(SELECTORS.dashboardContent)).toBeVisible();
  });

  test('TC002 - Verify login fails with invalid username', async ({ page }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Enter invalid username in the username field
    await page.locator(SELECTORS.usernameField).fill('invaliduser@example.com');
    await expect(page.locator(SELECTORS.usernameField)).toHaveValue('invaliduser@example.com');

    // Step 3: Enter valid password in the password field
    await page.locator(SELECTORS.passwordField).fill('ValidPass123!');
    await expect(page.locator(SELECTORS.passwordField)).toHaveAttribute('type', 'password');

    // Step 4: Click the Login button
    await page.locator(SELECTORS.loginButton).click();

    // Step 5: Verify error message is displayed
    await expect(page.locator(SELECTORS.errorMessage)).toBeVisible();
    await expect(page.locator(SELECTORS.errorMessage)).toContainText(/invalid.*username.*password|login.*failed/i);

    // Step 6: Verify user remains on login page
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();
  });

  test('TC003 - Verify login fails with invalid password', async ({ page }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Enter valid username in the username field
    await page.locator(SELECTORS.usernameField).fill('testuser@example.com');
    await expect(page.locator(SELECTORS.usernameField)).toHaveValue('testuser@example.com');

    // Step 3: Enter invalid password in the password field
    await page.locator(SELECTORS.passwordField).fill('WrongPassword123!');
    await expect(page.locator(SELECTORS.passwordField)).toHaveAttribute('type', 'password');

    // Step 4: Click the Login button
    await page.locator(SELECTORS.loginButton).click();

    // Step 5: Verify error message is displayed
    await expect(page.locator(SELECTORS.errorMessage)).toBeVisible();
    await expect(page.locator(SELECTORS.errorMessage)).toContainText(/invalid.*username.*password|login.*failed/i);

    // Step 6: Verify user remains on login page
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();
  });

  test('TC004 - Verify login fails with empty username field', async ({ page }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Leave username field empty
    await expect(page.locator(SELECTORS.usernameField)).toHaveValue('');

    // Step 3: Enter valid password in the password field
    await page.locator(SELECTORS.passwordField).fill('ValidPass123!');
    await expect(page.locator(SELECTORS.passwordField)).toHaveAttribute('type', 'password');

    // Step 4: Click the Login button
    await page.locator(SELECTORS.loginButton).click();

    // Step 5: Verify appropriate error message is displayed
    await expect(page.locator(SELECTORS.errorMessage)).toBeVisible();
    await expect(page.locator(SELECTORS.errorMessage)).toContainText(/username.*required|please.*enter.*username/i);

    // Step 6: Verify user remains on login page
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();
  });

  test('TC005 - Verify login fails with empty password field', async ({ page }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Enter valid username in the username field
    await page.locator(SELECTORS.usernameField).fill('testuser@example.com');
    await expect(page.locator(SELECTORS.usernameField)).toHaveValue('testuser@example.com');

    // Step 3: Leave password field empty
    await expect(page.locator(SELECTORS.passwordField)).toHaveValue('');

    // Step 4: Click the Login button
    await page.locator(SELECTORS.loginButton).click();

    // Step 5: Verify appropriate error message is displayed
    await expect(page.locator(SELECTORS.errorMessage)).toBeVisible();
    await expect(page.locator(SELECTORS.errorMessage)).toContainText(/password.*required|please.*enter.*password/i);

    // Step 6: Verify user remains on login page
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();
  });

  test('TC006 - Verify login fails with both empty fields', async ({ page }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Leave username field empty
    await expect(page.locator(SELECTORS.usernameField)).toHaveValue('');

    // Step 3: Leave password field empty
    await expect(page.locator(SELECTORS.passwordField)).toHaveValue('');

    // Step 4: Click the Login button
    await page.locator(SELECTORS.loginButton).click();

    // Step 5: Verify appropriate error messages are displayed for both fields
    await expect(page.locator(SELECTORS.errorMessage)).toBeVisible();
    const errorText = await page.locator(SELECTORS.errorMessage).textContent();
    expect(errorText.toLowerCase()).toMatch(/(username.*required|password.*required|please.*fill.*required)/);

    // Step 6: Verify user remains on login page
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();
  });

  test('TC007 - Verify password masking functionality', async ({ page }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Click on the password field to focus
    await page.locator(SELECTORS.passwordField).click();
    await expect(page.locator(SELECTORS.passwordField)).toBeFocused();

    // Step 3: Type password character by character
    await page.locator(SELECTORS.passwordField).type('TestPassword123', { delay: 100 });

    // Step 4: Verify the password is masked (input type is password)
    await expect(page.locator(SELECTORS.passwordField)).toHaveAttribute('type', 'password');
    
    // Step 5: Verify password field has correct value but displays masked
    await expect(page.locator(SELECTORS.passwordField)).toHaveValue('TestPassword123');
    
    // Additional check: Verify the computed style or visual representation shows masking
    const passwordField = page.locator(SELECTORS.passwordField);
    const inputType = await passwordField.getAttribute('type');
    expect(inputType).toBe('password');
  });

  test('TC008 - Verify Remember Me functionality when checked', async ({ page, context }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.rememberMeCheckbox)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Enter valid username in the username field
    await page.locator(SELECTORS.usernameField).fill('testuser@example.com');
    await expect(page.locator(SELECTORS.usernameField)).toHaveValue('testuser@example.com');

    // Step 3: Enter valid password in the password field
    await page.locator(SELECTORS.passwordField).fill('ValidPass123!');
    await expect(page.locator(SELECTORS.passwordField)).toHaveAttribute('type', 'password');

    // Step 4: Check the Remember Me checkbox
    await page.locator(SELECTORS.rememberMeCheckbox).check();
    await expect(page.locator(SELECTORS.rememberMeCheckbox)).toBeChecked();

    // Step 5: Click the Login button
    await page.locator(SELECTORS.loginButton).click();

    // Verify login success
    await expect(page).toHaveURL(/.*dashboard.*/);
    await expect(page.locator(SELECTORS.dashboardContent)).toBeVisible();

    // Step 6: Close the browser completely (simulate by creating new context)
    await context.close();

    // Step 7: Reopen browser and navigate to the application URL
    const newContext = await page.context().browser().newContext();
    const newPage = await newContext.newPage();
    await newPage.goto(LOGIN_URL);

    // Verify user behavior - either auto-logged in or username pre-filled
    try {
      // Check if automatically logged in
      await expect(newPage).toHaveURL(/.*dashboard.*/, { timeout: 5000 });
    } catch {
      // Or check if username is pre-filled
      await expect(newPage.locator(SELECTORS.usernameField)).toHaveValue('testuser@example.com');
    }

    await newContext.close();
  });

  test('TC009 - Verify Remember Me functionality when unchecked', async ({ page, context }) => {
    // Step 1: Navigate to the login page (done in beforeEach)
    await expect(page.locator(SELECTORS.usernameField)).toBeVisible();
    await expect(page.locator(SELECTORS.passwordField)).toBeVisible();
    await expect(page.locator(SELECTORS.rememberMeCheckbox)).toBeVisible();
    await expect(page.locator(SELECTORS.loginButton)).toBeVisible();

    // Step 2: Enter valid username in the username field
    await page.locator(SELECTORS.usernameField).fill('testuser@example.com');
    await expect(page.locator(SELECTORS.usernameField)).toHaveValue('testuser@example.com');

    // Step 3: Enter valid password in the password field
    await page.locator(SELECTORS.passwordField).fill('ValidPass123!');
    await expect(page.locator(SELECTORS.passwordField)).toHaveAttribute('type', 'password');

    // Step 4: Ensure Remember Me checkbox is unchecked
    await page.locator(SELECTORS.rememberMeCheckbox).uncheck();
    await expect(page.locator(SELECTORS.rememberMeCheckbox)).not.toBeChecked();

    // Step 5: Click the Login button
    await page.locator(SELECTORS.loginButton).click();

    // Verify login success
    await expect(page).toHaveURL(/.*dashboard.*/);
    await expect(page.locator(SELECTORS.dashboardContent)).toBeVisible();

    // Step 6: Close the browser completely (simulate by creating new context)
    await context.close();

    // Step 7: Reopen browser and navigate to the application URL
    const newContext = await page.context().browser().newContext();
    const newPage = await newContext.newPage();
    await newPage.goto(LOGIN_URL);

    // Verify user is directed to login page with empty fields
    await expect(newPage).toHaveURL(LOGIN_URL);
    await expect(newPage.locator(SELECTORS.usernameField)).toHaveValue('');
    await expect(newPage.locator(SELECTORS.passwordField)).toHaveValue('');
    await expect(newPage.locator