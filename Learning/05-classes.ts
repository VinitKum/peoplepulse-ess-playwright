
export {};

// Day 5 - Classes and Constructors

// 1. Create Employee Class

class Employee {

    // Properties
    public employeeName: string;
    private salary: number;
    protected department: string;
    readonly employeeId: number;

    // Constructor
    constructor( id: number, name: string, salary: number,department: string) 
    {

        this.employeeId = id;
        this.employeeName = name;
        this.salary = salary;
        this.department = department;

    }

    // Method
    public displayDetails(): void {

        console.log("Employee ID:", this.employeeId);
        console.log("Employee Name:", this.employeeName);
        console.log("Salary:", this.salary);
        console.log("Department:", this.department);

    }

}

// 2. Create Employee Object

const emp1 = new Employee(101,"Vinit",50000,"QA");

// 3. Access Public Property

console.log("Public Name:", emp1.employeeName);

// 4. Call Public Method

emp1.displayDetails();

// 5. Try accessing private property

// console.log(emp1.salary); // TypeScript error

// 6. Try modifying readonly property

// emp1.employeeId = 102; // TypeScript error
