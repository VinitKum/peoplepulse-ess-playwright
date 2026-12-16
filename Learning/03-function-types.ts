export { }
 // Day 3 - Function Types and Type Inference

// 1. Type Inference
let employeeName = "Vinit";
let employeeAge = 39;

console.log("Employee:", employeeName);
console.log("Age:", employeeAge);

// 2. Return Type Inference
function calculateSalary(basicSalary: number, bonus: number) {
    return basicSalary + bonus;
}

console.log("Total Salary:", calculateSalary(50000, 10000));

// 3. Function Type
type Calculator = (a: number, b: number) => number;

const addition: Calculator = (a, b) => a + b;

const multiplication: Calculator = (a, b) => a * b;

console.log("Addition:", addition(10, 20));
console.log("Multiplication:", multiplication(10, 20));

// 4. Optional Parameter
function getEmployeeDetails(name: string, department?: string): string {
    return department
        ? `${name} works in ${department}`
        : `${name} department not specified`;
}

console.log(getEmployeeDetails("Vinit"));
console.log(getEmployeeDetails("Vinit", "QA"));

// 5. Default Parameter
function startBrowser(browser: string = "chromium"): void {
    console.log("Starting browser:", browser);
}

startBrowser();
startBrowser("firefox");
