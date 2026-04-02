import {test,expect} from "@playwright/test";
import { LoginPage } from '../pages/LoginPage';

test.beforeEach(async ({page}) => {
    const login = new LoginPage(page);
    await login.goto();
    const title:string = await login.getTitleText();
    console.log("Title:", title);
    await login.expectTitle();
    await login.validateLogoIsVisible();
    await login.validateLogoIsLoaded();
});

test("[@scenario] Login to OrangeHRM page", async ({page}) => {
    const login = new LoginPage(page);
    await login.login('Admin', 'admin123');
    await page.waitForTimeout(3000);
    await page.screenshot({ path: 'screenshots/LoginTest.png', fullPage: true });
});

/*test("[@scenario] Navigate to Cricket teams",async ({page})=>{
    await page.goto("https://www.flipkart.com/",{
        waitUntil: 'domcontentloaded'
    });
    let title:string = await page.title();
    console.log("Title:", title);
    await expect(page).toHaveTitle("Online Shopping India Mobile, Cameras, Lifestyle & more Online @ Flipkart.com");
    const logo:Locator = await page.getByTitle("Cricket Teams");
    await logo.click();
    const Cricteam:Locator = page.getByText("Popular Men's International Teams");
    await expect(Cricteam).toBeVisible();
})*/
