import { test } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import "dotenv/config";

test.describe("Login Page Tests", () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
    });

    test("Valid Login Test", async () => {
        await loginPage.Login(process.env.AdminUsername!, process.env.AdminPassword!);
        await loginPage.Submit();
        // Add assertions to verify successful login
    });

    test("Invalid Login Test", async () => {
        await loginPage.Login("invalidUser", "invalidPass");
        await loginPage.Submit();
        // Add assertions to verify error message is shown
    });
});