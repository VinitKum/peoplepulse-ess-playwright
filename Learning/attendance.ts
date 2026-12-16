export interface Attendance {
    employeeId: number;
    status: string;
    workingDays: number;
}

export const objAttendance:Attendance = {
    employeeId: 101,
    status: "Present",
    workingDays: 22
}