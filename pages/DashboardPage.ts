import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    getWelcomeHeading(employeeName: string): Locator {

        return this.page.getByRole("heading", {
            name: `Good day, ${employeeName}`
        });
    }
}