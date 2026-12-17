import { test, expect } from "@playwright/test";

import { LoginPage } from "../../pages/LoginPage";
import { LeavePage } from "../../pages/LeavePage";
import { AdminLeavePage } from "../../pages/AdminLeavePage";
import { getLeaveByReason } from "../../utils/database";

    import {
            employeeCredentials,
            adminCredentials
    } from "../../test-data/credentials";


function formatDate(date: Date): string {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


test("Employee leave request should be approved by Admin", async ({ browser }) => {

    // Create two independent browser sessions
    const employeeContext = await browser.newContext();
    const adminContext = await browser.newContext();

    const employeePage = await employeeContext.newPage();
    const adminPage = await adminContext.newPage();

    try {

        // =====================================
        // STEP 1: Employee logs in and applies
        // =====================================

        const employeeLogin = new LoginPage(employeePage);
        const leavePage = new LeavePage(employeePage);

        await employeeLogin.navigate();

        await employeeLogin.login(
            employeeCredentials.email,
            employeeCredentials.password
        );

        await leavePage.navigate();

        const start = new Date();
        start.setDate(start.getDate() + 1);

        const end = new Date(start);
        end.setDate(end.getDate() + 1);

        const startDate = formatDate(start);
        const endDate = formatDate(end);

        // Unique reason identifies this particular request
        const reason = `E2E Approval ${Date.now()}`;

        await leavePage.applyForLeave(
            "Casual",
            startDate,
            endDate,
            reason
        );

        // Verify request is initially Pending
        const employeeRequest =
            leavePage.getLeaveRequestRow(reason);

        await expect(employeeRequest).toBeVisible();

        await expect(
            employeeRequest.locator("td").nth(5)
        ).toHaveText("PENDING");


        // =====================================
        // STEP 2: Admin logs in and approves
        // =====================================

        const adminLogin = new LoginPage(adminPage);
        const adminLeavePage = new AdminLeavePage(adminPage);

        await adminLogin.navigate();

        await adminLogin.login(
            adminCredentials.email,
            adminCredentials.password
        );

        await adminLeavePage.navigate();

        // Find the exact request
        const adminRequest =
            adminLeavePage.getLeaveRequestRow(reason);

        await expect(adminRequest).toHaveCount(1);

        // Approve the request
        await adminLeavePage.approveLeaveRequest(reason);

        // Verify Admin sees Approved status
        await expect(
            adminLeavePage.getRequestStatus(reason)
        ).toHaveText("APPROVED");        

    // STEP 3: Employee verifies the updated status

    await employeePage.reload();

// Wait for the sidebar to become available
await expect(employeePage.locator("aside")).toBeVisible();

// Open Leave Management again
await leavePage.navigate();

// Find the submitted request
const updatedRow = leavePage.getLeaveRequestRow(reason);

// Verify request is visible
await expect(updatedRow).toBeVisible();

// Verify the sixth column contains APPROVED
await expect(
    updatedRow.locator("td").nth(5)
).toHaveText("APPROVED");

// STEP 4: Verify the same request in SQLite

const dbLeave = getLeaveByReason(reason);

expect(dbLeave).toBeTruthy();

expect(dbLeave?.employee_id).toBe(1);
expect(dbLeave?.leave_type).toBe("CASUAL");
expect(dbLeave?.reason).toBe(reason);
expect(dbLeave?.status).toBe("APPROVED");

console.log("Final SQLite Record:", dbLeave);

}
    finally {

        // Close both independent browser sessions
        await Promise.all([
            employeeContext.close(),
            adminContext.close()
        ]);

    }

});
