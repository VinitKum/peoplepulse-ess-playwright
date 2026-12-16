import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LeavePage extends BasePage {

    readonly leaveType: Locator;
    readonly startDate: Locator;
    readonly endDate: Locator;
    readonly reason: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);

        this.leaveType = this.page.getByLabel("Leave type");
        this.startDate = this.page.getByLabel("Start date");
        this.endDate = this.page.getByLabel("End date");
        this.reason = this.page.getByLabel("Reason");

        this.submitButton = this.page.getByRole("button", {name: "Submit request"});
    }

async navigate() {

    const leaveButton = this.page.locator("aside")
        .getByRole("button", {
            name: /Leave Management/
        });

    //console.log("Matching buttons:", await leaveButton.count());

    await leaveButton.click();
}

    async applyForLeave(leaveTypeLabel: string,startDate: string,endDate: string,reason: string) 
{
    await this.leaveType.selectOption({label: leaveTypeLabel});

    await this.startDate.fill(startDate);

    await this.endDate.fill(endDate);

    await this.reason.fill(reason);

    await this.submitButton.click();
 }

    getLeaveRequestRow(reason: string): Locator {
        return this.page.getByRole("row").filter({hasText: reason});
    }
}