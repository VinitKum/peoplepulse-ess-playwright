export {};

// 1. Create an interface

interface Employee {
    employeeId: number;
    employeeName: string;
    department: string;
}

// 2. Create a class implementing the interface

class QAEngineer implements Employee {

    employeeId: number;
    employeeName: string;
    department: string;

    constructor(id: number, name: string, dept: string) {
        this.employeeId = id;
        this.employeeName = name;
        this.department = dept;
    }

    displayDetails(): void {
        console.log("Employee ID:", this.employeeId);
        console.log("Employee Name:", this.employeeName);
        console.log("Department:", this.department);
    }
}

// 3. Create an object

const qa = new QAEngineer(101, "Vinit", "QA");

// 4. Call method

qa.displayDetails();

// 5. Create a type alias

type BrowserName = "chromium" | "firefox" | "webkit";

const browser: BrowserName = "chromium";

console.log("Browser:", browser);

// 6. Inheritance

class AutomationEngineer extends QAEngineer {

    runAutomation(): void {
        console.log("Running Playwright automation");
    }
}

// 7. Create child class object

const automation = new AutomationEngineer(
    102,
    "Rahul",
    "Automation"
);

automation.displayDetails();
automation.runAutomation();
