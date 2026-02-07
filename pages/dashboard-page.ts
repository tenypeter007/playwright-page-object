import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly dashboardTitle: Locator;
  readonly userProfile: Locator;
  readonly navigationMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardTitle = page.locator('[data-testid="dashboard-title"], h1:has-text("Dashboard"), .dashboard-title');
    this.userProfile = page.locator('[data-testid="user-profile"], .user-profile, .profile');
    this.navigationMenu = page.locator('[data-testid="navigation"], .nav, .navigation');
  }

  async verifyDashboardIsLoaded() {
    await expect(this.page).toHaveURL(/.*dashboard.*/);
    await expect(this.dashboardTitle).toBeVisible();
  }

  async verifyUserSessionIsActive() {
    await expect(this.userProfile).toBeVisible();
    await expect(this.navigationMenu).toBeVisible();
  }

  async waitForDashboardLoad() {
    await this.page.waitForURL(/.*dashboard.*/);
    await expect(this.dashboardTitle).toBeVisible({ timeout: 10000 });
  }
}