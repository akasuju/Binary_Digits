import { test, chromium, expect } from "@playwright/test";
import { LoginPage } from '../Pages/LoginPage';
import "dotenv/config";
import { env } from "node:process";


function createAuthHeader(username: string, password: string) {
    return 'Basic ' + btoa(username + ':' + password);
}

test('auth test', async () => {



    // const loginPage = new LoginPage(page);
    // await loginPage.Login(process.env.AdminUsername!, process.env.AdminPassword!);
    // await loginPage.Submit();
    // await expect(page).toHaveURL('https://qa.bdpl.com.np/admin');

});

test.describe('auth test', async () => {

    // test.beforeEach(async ({ page }) => {
    //     await page.goto('https://qa.bdpl.com.np/sign-in');
    //     console.log(process.env.AdminUsername!);
    //     console.log(process.env.AdminPassword!);
    // });

    test("Valid Login Test", async ({ page }) => {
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
    test("Login Debug Test", async ({ page }) => {
        console.log(process.env.LoginURL);
        await page.goto(process.env.LoginURL!);
        console.log(process.env.LoginURL);
        // Add assertions to verify successful login
    });

});