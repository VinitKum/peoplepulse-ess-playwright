export { }
// Day 2 - TypeScript Functions

// 1. Normal Function
function greetTester(): void {
    console.log("Welcome to Playwright Learning!");
}

// 2. Function with Parameters
function addNumbers(a: number, b: number): number {
    return a + b;
}

// 3. Function returning String
function getEmployeeName(): string {
    return "Vinit";
}

// 4. Arrow Function
const multiplyNumbers = (a: number, b: number): number => {
    return a * b;
};

// Function Calls
greetTester();

let sum = addNumbers(10, 20);
console.log("Addition Result:", sum);

let employee = getEmployeeName();
console.log("Employee Name:", employee);

let product = multiplyNumbers(5, 4);
console.log("Multiplication Result:", product);
