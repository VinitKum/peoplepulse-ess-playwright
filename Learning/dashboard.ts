import {
    employee,
    getEmployeeDetails,
    objAttendance
} from "./index";

console.log("Employee Name:", employee.employeeName);
console.log("Employee Details:", getEmployeeDetails());

console.log("Attendance Status:", objAttendance.status);
console.log("Working Days:", objAttendance.workingDays);