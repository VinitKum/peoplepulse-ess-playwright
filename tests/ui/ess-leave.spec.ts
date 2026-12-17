import { test, expect } from "@playwright/test";

import { LoginPage } from "../../pages/LoginPage";
import { LeavePage } from "../../pages/LeavePage";

import { employeeCredentials } from "../../test-data/credentials";

function formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

test("Employee should apply for Casual Leave", async ({ page }) => {

    const loginPage = new LoginPage(page);
    const leavePage = new LeavePage(page);

    // Step 1: Employee login
    await loginPage.navigate();

    await loginPage.login(
        employeeCredentials.email,
        employeeCredentials.password
    );

    // Step 2: Open Leave Management
    await leavePage.navigate();

    // Step 3: Prepare future dates
    const start = new Date(); 
    start.setDate(start.getDate() + 1);

    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const startDate = formatDate(start);
    const endDate = formatDate(end);

    const reason = `E2E Leave Request ${Date.now()}`;

    // Step 4: Apply for leave
    await leavePage.applyForLeave(
        "Casual",
        startDate,
        endDate,
        reason
    );

    // Step 5: Verify submitted request
    const requestRow = leavePage.getLeaveRequestRow(reason);

// Verify row is visible
await expect(requestRow).toBeVisible();

// Find all TD cells inside this row
const cells = requestRow.locator("td");

// Verify all six columns
await expect(cells).toHaveCount(6);

await expect(cells.nth(0)).toHaveText("David Miller");

await expect(cells.nth(1)).toHaveText("CASUAL");

await expect(cells.nth(2)).toHaveText(startDate);

await expect(cells.nth(3)).toHaveText(endDate);

await expect(cells.nth(4)).toHaveText(reason);

await expect(cells.nth(5)).toHaveText("PENDING");
});
