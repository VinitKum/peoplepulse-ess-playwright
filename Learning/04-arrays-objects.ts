export { }
// Day 4 - Arrays, Tuples, Objects and Interfaces

// 1. Array
let browserNames: string[] = [
    "Chrome",
    "Firefox",
    "Edge"
];

console.log("Available Browsers:", browserNames);
console.log("First Browser:", browserNames[0]);

// 2. Tuple
let employeeInfo: [number, string, boolean] =
    [101, "Vinit", true];

console.log("Employee ID:", employeeInfo[0]);
console.log("Employee Name:", employeeInfo[1]);

// 3. Object
let employee = {
    id: 101,
    name: "Vinit",
    department: "QA"
};

console.log("Employee Object:", employee);

// 4. Interface
interface ESSUser {
    id: number;
    name: string;
    department: string;
    isActive: boolean;
}

// 5. Object following Interface
let essEmployee: ESSUser = {
    id: 102,
    name: "Ram",
    department: "Development",
    isActive: true
};

console.log("ESS Employee:", essEmployee);

// 6. Array of Interface Objects
let employeeList: ESSUser[] = [
    {
        id: 101,
        name: "Vinit",
        department: "QA",
        isActive: true
    },
    {
        id: 102,
        name: "Ram",
        department: "Development",
        isActive: true
    },
    {
        id: 103,
        name: "Amit",
        department: "HR",
        isActive: false
    }
];

console.log("All Employees:", employeeList);
console.log("First Employee:", employeeList[0].name);
