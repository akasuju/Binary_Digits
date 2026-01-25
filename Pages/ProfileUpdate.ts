import { Page } from "@playwright/test"
import "dotenv/config";
export class ProfileUpdate {
    constructor(private page: Page) { }
    //how to make fullname not required

    async FullNameUpdate(fullName?: string) {
        if (fullName) {
            const FullNameField = this.page.getByRole('textbox', { name: 'Your Full Name' });
            await FullNameField.fill(fullName);
        }
    }
    async AgeUpdate(age?: string) {
        if (age) {
            const AgeField = this.page.getByRole('textbox', { name: 'Your Age' });
            await AgeField.fill(age);
        }
    }
    async UsernameUpdate(username?: string) {
        if (username) {
            const UsernameField = this.page.getByRole('textbox', { name: 'Username' });
            await UsernameField.fill(username);
        }
    }
    async DistrictUpdate(district?: string) {
        if (district) {
            const DistrictField = this.page.getByRole('combobox', { name: 'Your District' });
            await DistrictField.fill(district);
        }
    }
    async OccupationUpdate(occupation?: string) {
        if (occupation) {
            const OccupationField = this.page.getByRole('combobox', { name: 'Your Occupation' });
            await OccupationField.fill(occupation);
        }
    }

    async GenderUpdateMale() {
        const GenderField = this.page.getByRole('combobox', { name: 'Your Gender' }).click();
        const GenderOption = this.page.getByRole('option', { name: "Male    " }).click();
    }
    async GenderUpdateFemale() {
        const GenderField = this.page.getByRole('combobox', { name: 'Your Gender' }).click();
        const GenderOption = this.page.getByRole('option', { name: "   Female" }).click();
    }
    async UpdateChanges() {
        const UpdateButton = this.page.getByRole('button', { name: 'Update Changes' });
        await UpdateButton.click();
    }

}