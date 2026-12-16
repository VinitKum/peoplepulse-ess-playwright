
import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AdminLeavePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async navigate() {
        await this.page.locator("aside")
            .getByRole("button", {
                name: /Leave Management/
            })
            .click();
    }

    getLeaveRequestRow(reason: string): Locator {
        return this.page.getByRole("row").filter({
            hasText: reason
        });
    }

    getApproveButton(reason: string): Locator {

        const requestRow = this.getLeaveRequestRow(reason);

        return requestRow.getByRole("button", {
            name: "Approve",
            exact: true
        });
    }

    getRejectButton(reason: string): Locator {

        const requestRow = this.getLeaveRequestRow(reason);

        return requestRow.getByRole("button", {
            name: "Reject",
            exact: true
        });
    }

    getRequestStatus(reason: string): Locator {

        return this.getLeaveRequestRow(reason).locator("td").nth(5);
    }

    async approveLeaveRequest(reason: string) {

        await this.getApproveButton(reason).click();
    }
}
