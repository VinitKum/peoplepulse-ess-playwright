
import { test, expect } from "@playwright/test";

import { LoginPage } from "../../pages/LoginPage";
import { DashboardPage } from "../../pages/DashboardPage";

import {
    employeeCredentials,
    invalidCredentials
} from "../../test-data/credentials";


// 1. Successful employee login
test("Employee should login successfully", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.navigate();

    await loginPage.login(
        employeeCredentials.email,
        employeeCredentials.password
    );

    await expect(
        dashboardPage.getWelcomeHeading(employeeCredentials.name)
    ).toBeVisible();

});


// 2. Sign in button should be enabled
test("Sign in button should be enabled", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await expect(loginPage.signInButton).toBeEnabled();

});


// 3. Login should fail with invalid password
test("Login should fail with invalid password", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        invalidCredentials.email,
        invalidCredentials.password
    );

    await expect(loginPage.errorMessage).toBeVisible();

});


// 4. Login should not proceed with empty credentials
test("Login should remain on the login page with empty credentials", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    // Clear any possible autofilled values
    await loginPage.emailInput.fill("");
    await loginPage.passwordInput.fill("");

    // Verify both fields are empty
    await expect(loginPage.emailInput).toHaveValue("");
    await expect(loginPage.passwordInput).toHaveValue("");

    // Click Sign in
    await loginPage.clickSignIn();

    // Verify user remains on login page
    await expect(page).toHaveURL("http://localhost:5173/");

    await expect(loginPage.emailInput).toHaveValue("");
    await expect(loginPage.passwordInput).toHaveValue("");

});


// 5. Login should reject invalid email format
test("Login should reject an invalid email format", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.emailInput.fill("david@");

    await loginPage.passwordInput.fill(
        employeeCredentials.password
    );

    // Inspect HTML5 browser validation
    const emailIsValid = await loginPage.emailInput.evaluate(
        (element: HTMLInputElement) => element.validity.valid
    );

    expect(emailIsValid).toBe(false);

    // Attempt to submit
    await loginPage.clickSignIn();

    // Verify email remains unchanged and user is not redirected
    await expect(loginPage.emailInput).toHaveValue("david@");

    await expect(page).toHaveURL("http://localhost:5173/");

});
