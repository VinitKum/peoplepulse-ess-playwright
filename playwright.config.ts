import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

const isCI = process.env.CI === "true";

export default defineConfig({

    // Test discovery
    testDir: "./tests",

    // Execution
    fullyParallel: true,
    forbidOnly: isCI,
    retries: isCI ? 2 : 0,
    workers: isCI ? 2 : 1,

    // Timeouts
    timeout: 30_000,

    expect: {
        timeout: 5_000
    },

    // Reporting
    reporter: [
        ["list"],
        ["html", {
            outputFolder: "playwright-report",
            open: "never"
        }]
    ],

    // Browser configuration
    use: {
        baseURL: process.env.BASE_URL || "http://localhost:5173",

        trace: "retain-on-failure",
        screenshot: "only-on-failure",
        video: "retain-on-failure",

        actionTimeout: 10_000,
        navigationTimeout: 15_000
    },

    // Browser projects
    projects: [
        {
            name: "chromium",
            use: {
                ...devices["Desktop Chrome"]
            }
        }
    ],

    // Test execution artifacts
    outputDir: "test-results"

});