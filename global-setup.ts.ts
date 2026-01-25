import { chromium } from '@playwright/test';
import "dotenv/config";



async function globalSetup() {
    console.log(' Running global setup');
    console.log(' BASIC AUTH USER:', process.env.BASIC_AUTH_USER);
    console.log(' BASIC AUTH PASS:', process.env.BASIC_AUTH_PASS);

    const browser = await chromium.launch();

    const context = await browser.newContext({
        httpCredentials: {
            username: process.env.BASIC_AUTH_USER!,
            password: process.env.BASIC_AUTH_PASS!,
        },
    });

    const page = await context.newPage();

    await page.goto('https://qa.bdpl.com.np/sign-in');

    // save auth state
    await context.storageState({ path: 'auth.json' });

    await browser.close();
}

export default globalSetup;
