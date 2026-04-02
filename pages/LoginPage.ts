import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly url = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  readonly title = 'OrangeHRM';
  readonly orangeHRMLogo;
  readonly username;
  readonly password;
  readonly loginBtn;

  constructor(page: Page) {
    this.page = page;
    this.orangeHRMLogo = page.locator('.orangehrm-login-branding img');
    this.username = page.locator('//input[@name="username"]');
    //this.username = page.getByText("Username");
    this.password = page.locator('input[name="password"]');
    //this.password = page.getByText("Password");
    this.loginBtn = page.locator('//button[@type="submit"]');
    //this.loginBtn = page.getByText("Login");
  }

  async goto() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
  }

  async login(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

  async expectTitle() {
    await expect(this.page).toHaveTitle(this.title);
  }

  async getTitleText(): Promise<string> {
    return await this.page.title();
  }

  async validateLogoIsVisible() {
    await expect(this.orangeHRMLogo).toBeVisible();
  }

  async validateLogoIsLoaded() {
    await expect(this.orangeHRMLogo).toHaveAttribute(
      'src',
      /ohrm_branding\.png/
    );
  }
}

export default LoginPage;