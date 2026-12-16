export {};

interface EmployeeProfile {
    employeeId: number;
    employeeName: string;
}

interface Attendance {
    presentDays: number;
    absentDays: number;
} 

interface Payroll {
    monthlySalary: number;
}

// Simulating Profile API
function getProfile(): Promise<EmployeeProfile> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                employeeId: 101,
                employeeName: "David"
            });
        }, 1000);
    });
}

// Simulating Attendance API
function getAttendance(): Promise<Attendance> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Attendance API is unavailable"));
        }, 1500);
    });
}

// Simulating Payroll API
function getPayroll(): Promise<Payroll> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                monthlySalary: 75000
            });
        }, 2000);
    });
}

async function loadEmployeeDashboard() {

    try {
        console.log("Loading ESS Dashboard...");
        
        const results=await Promise.allSettled([
            getProfile(),
            getAttendance(),
            getPayroll()
        ]);
        
        results.forEach((result) => {
            if (result.status === "fulfilled") {
                console.log("Successful API result:", result.value);
            } else {
                console.log("Failed API reason:", result.reason);
            }
        });
        
    } catch (error) {
        console.log("Dashboard error:", error);
    } finally {
        console.log("Dashboard loading completed.");
    }
}

loadEmployeeDashboard();