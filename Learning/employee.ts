export const employeeName = "David";

export function getEmployeeId(): number {
    return 101;
}

export interface Employee {
    employeeId: number;
    employeeName: string;
}

export const employee: Employee = {
    employeeId: 101,
    employeeName: "David"
};

export function getEmployeeDetails(): string {
    return `${employee.employeeId} - ${employee.employeeName}`;
}