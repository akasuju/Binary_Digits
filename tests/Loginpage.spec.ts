
import { LoginPage } from '../Pages/LoginPage';
import "dotenv/config";
import { test, expect } from '../auth.fixture.ts';


test('admin login', async ({ page }) => {
    await page.goto('https://qa.bdpl.com.np/sign-in');
    const loginPage = new LoginPage(page);
    await loginPage.Login(process.env.AdminUsername!, process.env.AdminPassword!);
    await loginPage.Submit();
    await page.waitForLoadState('networkidle'), { timeout: 6000 };
   await expect(page).toHaveURL('https://qa.bdpl.com.np/admin');
});





test('Dashboard opens', async ({ page }) => {
    await page.goto('https://qa.bdpl.com.np/sign-in');
    await expect(page).toHaveTitle(/signin/);
});

// test('auth test', async () => {
//     const browser = await chromium.launch();
//     const context = await browser.newContext({
//         httpCredentials: {
//             username: process.env.BASIC_AUTH_USER!,
//             password: process.env.BASIC_AUTH_PASS!
//         }
//     });
//     const page = await context.newPage();
//     await page.goto('https://qa.bdpl.com.np/sign-in');
//     // Add assertions to verify successful navigation
//     await expect(page).toHaveURL('https://qa.bdpl.com.np/sign-in');
//     const LoginPageInstance = new LoginPage(page);
//     await LoginPageInstance.Login(process.env.AdminUsername!, process.env.AdminPassword!);
//     await LoginPageInstance.Submit();
//     await page.waitForLoadState('networkidle');
//     expect(page).toHaveURL('https://qa.bdpl.com.np/admin');
//     await page.pause();
// });

test.describe("Login Page Tests", () => {


    test("Valid admin Login Test", async ({ page }) => {

        await page.goto(process.env.LoginURL!);
        const loginPage = new LoginPage(page);
        await loginPage.Login(process.env.AdminUsername!, process.env.AdminPassword!);
        await loginPage.Submit();
        // Add assertions to verify successful login
    });

    test.fail("Invalid Login Test", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.Login("invalidUser", "invalidPass");
        await loginPage.Submit();
        // Add assertions to verify error message is shown
        await expect(page.getByRole('region', { name: 'Notifications alt+T' })).toBeVisible();
    });
    test("valid user  Test", async ({ page }) => {
        await page.goto(process.env.LoginURL!);
       const loginPage = new LoginPage(page);
        await loginPage.Login(process.env.Username!, process.env.Password!);
        await loginPage.Submit();
        await expect(page).toHaveURL('https://qa.bdpl.com.np');
        // Add assertions to verify successful login
    });

});