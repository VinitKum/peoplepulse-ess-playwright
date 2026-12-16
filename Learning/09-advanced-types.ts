
export {};

// =====================================================
// DAY 9: OPTIONAL PROPERTIES AND ADVANCED TYPES
// =====================================================


// 1. OPTIONAL PROPERTIES (?)
// department is optional, while employeeId and
// employeeName are mandatory.

interface Employee { 
    readonly employeeId: number;
    employeeName: string;
    department?: string;
}

const employee1: Employee = {
    employeeId: 101,
    employeeName: "Vinit"
};

const employee2: Employee = {
    employeeId: 102,
    employeeName: "Rahul",
    department: "QA"
};

console.log("1. OPTIONAL PROPERTIES");
console.log(employee1);
console.log(employee2);
console.log("Department:", employee1.department); // undefined


// 2. READONLY PROPERTIES
// employeeId cannot be reassigned after initialization.

console.log("\n2. READONLY PROPERTIES");

employee1.employeeName = "Vinit Kumar"; // Allowed

// employee1.employeeId = 103;
// Compilation error: readonly property

console.log("Updated Employee Name:", employee1.employeeName);
console.log("Employee ID:", employee1.employeeId);


// 3. UNION TYPES (|)
// Employee ID can be either string or number.

function displayEmployeeId(employeeId: string | number): void {
    console.log("Employee ID:", employeeId);
}

console.log("\n3. UNION TYPES");
displayEmployeeId(101);
displayEmployeeId("EMP102");


// 4. INTERSECTION TYPES (&)
// Combines Employee and Department information.

interface Department {
    departmentName: string;
    manager: string;
}

type EmployeeDetails = Employee & Department;

const completeEmployee: EmployeeDetails = {
    employeeId: 103,
    employeeName: "Amit",
    department: "Automation",
    departmentName: "QA",
    manager: "Rahul"
};

console.log("\n4. INTERSECTION TYPES");
console.log(completeEmployee);


// 5. LITERAL TYPES
// Only the predefined test statuses are permitted.

type TestStatus = "PASS" | "FAIL" | "SKIPPED";

let currentTestStatus: TestStatus = "PASS";

console.log("\n5. LITERAL TYPES");
console.log("Current Test Status:", currentTestStatus);

currentTestStatus = "SKIPPED";
console.log("Updated Test Status:", currentTestStatus);

// currentTestStatus = "PENDING";
// Compilation error: PENDING is not an allowed value.


// 6. TYPE NARROWING (typeof)
// TypeScript identifies the actual type using conditions.

function processEmployeeId(employeeId: string | number): void {

    if (typeof employeeId === "string") {
        console.log("String Employee ID:", employeeId.toUpperCase());
    } else {
        console.log("Numeric Employee ID:", employeeId.toFixed(0));
    }
}

console.log("\n6. TYPE NARROWING");
processEmployeeId("emp101");
processEmployeeId(102);


// 7. TYPE GUARDS (instanceof and in)
// instanceof checks class instances.
// in checks whether an object contains a property.

class EmployeeRecord {
    constructor(public employeeName: string) {}
}

class ManagerRecord {
    constructor(public managerName: string) {}
}

function displayPerson(
    person: EmployeeRecord | ManagerRecord
): void {

    if (person instanceof EmployeeRecord) {
        console.log("Employee:", person.employeeName);
    } else {
        console.log("Manager:", person.managerName);
    }
}

console.log("\n7. TYPE GUARDS - INSTANCEOF");

displayPerson(new EmployeeRecord("Vinit"));
displayPerson(new ManagerRecord("Rahul"));


// Type guard using the in operator.

interface EmployeeUser {
    employeeName: string;
}

interface ManagerUser {
    managerName: string;
}

function displayUser(user: EmployeeUser | ManagerUser): void {

    if ("employeeName" in user) {
        console.log("Employee User:", user.employeeName);
    } else {
        console.log("Manager User:", user.managerName);
    }
}

console.log("\nTYPE GUARD - IN OPERATOR");

displayUser({ employeeName: "Vinit" });
displayUser({ managerName: "Rahul" });


// =====================================================
// END OF DAY 9
// =====================================================

console.log("\nDay 9 Advanced Types Completed Successfully!");
