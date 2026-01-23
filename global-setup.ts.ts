import {test, expect, chromium} from '@playwright/test';


 function createAuthHeader(username: string, password: string) {
    return 'Basic '+ btoa(username +':'+ password);}

test('auth test', async()=>{

    const browser = await chromium.launch({headless: false});
    const context= await browser.newContext();
    const page = await context.newPage();
    const username = process.env.BASIC_AUTH_USER!;
    const password = process.env.BASIC_AUTH_PASS!;
    page.setExtraHTTPHeaders({Authorization : createAuthHeader(username, password)});

    await page.goto('https://qa.bdpl.com.np/sign-in');

});