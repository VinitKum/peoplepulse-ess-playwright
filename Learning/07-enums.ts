export {};

enum TestStatus {
    PASS = "PASS",
    FAIL = "FAIL",
    SKIPPED = "SKIPPED",
    PENDING = "PENDING"
}

let currentStatus: TestStatus = TestStatus.PASS;

console.log("Current Test Status:", currentStatus);

enum Browser {
    CHROME = "CHROME",
    FIREFOX = "FIREFOX",
    EDGE = "EDGE"
}

let selectedBrowser: Browser = Browser.CHROME;

console.log("Selected Browser:", selectedBrowser);