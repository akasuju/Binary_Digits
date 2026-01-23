import { Page } from "@playwright/test";
import "dotenv/config";
export class LoginPage {

    constructor(private page: Page) { }
    async Login(username: string, password: string) {
        await this.page.goto(process.env.LoginURL!);
        const usernameField = await this.page.getByPlaceholder('Enter your email or username');
        await usernameField.fill(username);
        const passwordField = await this.page.getByPlaceholder('Enter your password here...');
        await passwordField.fill(password);
    }
    async Submit() {
        const loginButton = await this.page.getByRole('button', { name: 'Login' });
        await loginButton.click();
    }   
    
}