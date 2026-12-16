import { Page } from "@playwright/test";

export class BasePage {

    constructor(protected readonly page: Page) {
    }

    async navigateTo(url: string) {
        await this.page.goto(url);
    }
}