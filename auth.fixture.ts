import { test as base, chromium, expect, Page } from '@playwright/test';

type AuthFixtures = {
  page: Page;
};

export const test = base.extend<AuthFixtures>({
  page: async ({ }, use) => {
    const browser = await chromium.launch();

    const context = await browser.newContext({
      httpCredentials: {
        username: process.env.BASIC_AUTH_USER!,
        password: process.env.BASIC_AUTH_PASS!,
      },
    });

    const page = await context.newPage();
    await use(page);
    await browser.close();
  },
});

export { expect };
