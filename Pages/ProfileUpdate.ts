import {Page} from "@playwright/test"
import "dotenv/config";
export class ProfileUpdate {
    constructor(private page: Page) {}
    
    async navigateToProfile() {
        await this.page.goto(process.env.ProfileURL!);
    }
}