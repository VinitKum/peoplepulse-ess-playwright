
export {};

// =====================================================
// DAY 8: TYPESCRIPT GENERICS
// =====================================================

// 1. GENERIC FUNCTIONS
// A generic function can accept different data types
// while preserving type safety.

function getValue<T>(value: T): T {
    return value;
}

const stringValue = getValue<string>("Hello TypeScript");
const numberValue = getValue<number>(100);
const booleanValue = getValue<boolean>(true);

console.log("1. GENERIC FUNCTIONS");
console.log(stringValue);
console.log(numberValue);
console.log(booleanValue);


// 2. GENERIC ARRAYS
// T[] represents an array of type T.

function getFirstItem<T>(data: T[]): T {
    return data[0];
}

const firstNumber = getFirstItem([10, 20, 30]);
const firstEmployee = getFirstItem(["Vinit", "Rahul", "Amit"]);

console.log("\n2. GENERIC ARRAYS");
console.log(firstNumber);
console.log(firstEmployee);


// 3. GENERIC INTERFACES
// One interface can represent different API response types.

interface Employee {
    employeeId: number;
    employeeName: string;
}

interface Payroll {
    employeeId: number;
    salary: number;
}

interface Attendance {
    employeeId: number;
    workingDays: number;
}

interface ApiResponse<T> {
    status: string;
    message: string;
    data: T;
}

const employeeResponse: ApiResponse<Employee> = {
    status: "SUCCESS",
    message: "Employee details fetched",
    data: {
        employeeId: 101,
        employeeName: "Vinit"
    }
};

const payrollResponse: ApiResponse<Payroll> = {
    status: "SUCCESS",
    message: "Payroll details fetched",
    data: {
        employeeId: 101,
        salary: 75000
    }
};

const attendanceResponse: ApiResponse<Attendance> = {
    status: "SUCCESS",
    message: "Attendance details fetched",
    data: {
        employeeId: 101,
        workingDays: 22
    }
};

console.log("\n3. GENERIC INTERFACES");
console.log(employeeResponse.data.employeeName);
console.log(payrollResponse.data.salary);
console.log(attendanceResponse.data.workingDays);


// 4. GENERIC CONSTRAINTS
// T extends HasName means the object must contain
// an employeeName property of type string.

interface HasName {
    employeeName: string;
}

function printEmployee<T extends HasName>(employee: T): void {
    console.log("Employee Name:", employee.employeeName);
}

const employeeDetails = {
    employeeId: 101,
    employeeName: "Vinit",
    department: "QA Automation"
};

console.log("\n4. GENERIC CONSTRAINTS");
printEmployee(employeeDetails);


// 5. GENERIC CLASSES
// A generic class can work with different data types.

class TestData<T> {
    constructor(public data: T) {}

    getData(): T {
        return this.data;
    }
}

const employeeTestData = new TestData<Employee>({
    employeeId: 101,
    employeeName: "Vinit"
});

const employeeIdTestData = new TestData<number>(101);
const employeeNameTestData = new TestData<string>("Vinit");

console.log("\n5. GENERIC CLASSES");
console.log(employeeTestData.getData().employeeName);
console.log(employeeIdTestData.getData());
console.log(employeeNameTestData.getData());


// 6. MULTIPLE GENERIC PARAMETERS
// T and U represent two independent generic types.

class EmployeeData<T, U> {
    constructor(
        public employeeId: T,
        public employeeName: U
    ) {}
}

const employee1 = new EmployeeData<number, string>(
    101,
    "Vinit"
);

const employee2 = new EmployeeData<string, string>(
    "EMP102",
    "Rahul"
);

console.log("\n6. MULTIPLE GENERIC PARAMETERS");
console.log(employee1);
console.log(employee2);


// 7. DEFAULT GENERIC TYPES
// T = string provides string as the default type
// when no type argument or inferred type is available.

class DefaultValue<T = string> {
    value!: T;
}

const defaultResponse = new DefaultValue();
defaultResponse.value = "Login Successful";

const numberResponse = new DefaultValue<number>();
numberResponse.value = 200;

console.log("\n7. DEFAULT GENERIC TYPES");
console.log(defaultResponse.value);
console.log(numberResponse.value);


// =====================================================
// END OF DAY 8: GENERICS
// =====================================================

console.log("\nDay 8 Generics Completed Successfully!");
