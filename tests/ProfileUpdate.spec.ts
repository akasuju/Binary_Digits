import { test, expect } from '../auth.fixture.ts';
import { LoginPage } from "../Pages/LoginPage";
import "dotenv/config";
import { ProfileUpdate } from '../Pages/ProfileUpdate';

test("Profile Navigation Test", async ({ page }) => {
    await page.goto(process.env.LoginURL!);
    const loginPage = new LoginPage(page);
    await loginPage.Login(process.env.Username!, process.env.Password!);
    await loginPage.Submit();
    await page.waitForLoadState('networkidle');
    await page.goto(process.env.ProfileURL!);
    const profileUpdate = new ProfileUpdate(page);
    await profileUpdate.FullNameUpdate("Aka Suju")
    await profileUpdate.AgeUpdate("25")
    await profileUpdate.UsernameUpdate("AkaSuju")
    await profileUpdate.DistrictUpdate("Kathmandu")
    await profileUpdate.OccupationUpdate("Engineer")
    await profileUpdate.GenderUpdateMale()
    await profileUpdate.UpdateChanges();
    // Add assertions to verify successful navigation to profile page
});
test("Update Profile Test", async ({ page }) => {
    await page.goto(process.env.ProfileURL!);
    const profileUpdate = new ProfileUpdate(page);
    await profileUpdate.FullNameUpdate("Sujan Chettri")
    await profileUpdate.AgeUpdate("26")
    await profileUpdate.UsernameUpdate("SujanChettri")
    await profileUpdate.DistrictUpdate("Lalitpur")
    await profileUpdate.OccupationUpdate("Developer")
    await profileUpdate.GenderUpdateFemale()
    await profileUpdate.UpdateChanges();

})

test("Update blank Profile Test", async ({ page }) => {
    await page.goto(process.env.ProfileURL!);
    const profileUpdate = new ProfileUpdate(page);
    await profileUpdate.FullNameUpdate("")
    await profileUpdate.AgeUpdate("")
    await profileUpdate.UsernameUpdate("")
    await profileUpdate.DistrictUpdate("")
    await profileUpdate.OccupationUpdate("")
    await profileUpdate.GenderUpdateMale()
    await profileUpdate.UpdateChanges();
});