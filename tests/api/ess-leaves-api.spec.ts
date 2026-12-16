import { test, expect } from "@playwright/test";

import {
    employeeCredentials,
    adminCredentials
} from "../../test-data/credentials";

import { getLeaveById } from "../../utils/database";

const API_URL = "http://localhost:4000";

function formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

test("Employee should create leave request through API", async ({ request }) => {

    // STEP 1: Login and obtain JWT token

    const loginResponse = await request.post(`${API_URL}/api/login`, {
        data: {
            email: employeeCredentials.email,
            password: employeeCredentials.password
        }
    });

    expect(loginResponse.status()).toBe(200);

    const loginData = await loginResponse.json();

    const token = loginData.token;

    expect(token).toBeTruthy();


    // STEP 2: Prepare leave request data

    const start = new Date();
    start.setDate(start.getDate() + 1);

    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const reason = `API Leave Request ${Date.now()}`;

    const leaveData = {
        leave_type: "CASUAL",
        start_date: formatDate(start),
        end_date: formatDate(end),
        reason: reason
    };


    // STEP 3: Submit POST request with JWT

    const response = await request.post(`${API_URL}/api/leaves`, {

        headers: {
            Authorization: `Bearer ${token}`
        },

        data: leaveData
    });


    // STEP 4: Validate HTTP status

    expect(response.status()).toBe(201);


    // STEP 5: Extract response body

    const responseBody = await response.json();

    console.log("Created Leave Response:", responseBody);

    expect(responseBody.id).toBeTruthy();


    // STEP 6: Retrieve leave requests using GET

    const getResponse = await request.get(`${API_URL}/api/leaves`, {

        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();

    // Find the leave request we just created
    const createdLeave = getBody.leaves.find(
        (leave: any) => leave.id === responseBody.id
    );

    expect(createdLeave).toBeTruthy();

    expect(createdLeave.leave_type).toBe("CASUAL");
    expect(createdLeave.reason).toBe(reason);
    expect(createdLeave.start_date).toBe(leaveData.start_date);
    expect(createdLeave.end_date).toBe(leaveData.end_date);
    expect(createdLeave.status).toBe("PENDING");

    console.log("Verified Leave:", createdLeave);
    
        // STEP 7: Verify the record directly in SQLite

    const dbLeave = getLeaveById(responseBody.id);

    expect(dbLeave).toBeTruthy();

    // Validate database values
    expect(dbLeave?.id).toBe(responseBody.id);
    expect(dbLeave?.leave_type).toBe(leaveData.leave_type);
    expect(dbLeave?.start_date).toBe(leaveData.start_date);
    expect(dbLeave?.end_date).toBe(leaveData.end_date);
    expect(dbLeave?.reason).toBe(leaveData.reason);
    expect(dbLeave?.status).toBe("PENDING");

    console.log("Database Record:", dbLeave);

});

test("Leave API should reject request with missing reason", async ({ request }) => {

    // Login
    const loginResponse = await request.post(`${API_URL}/api/login`, {
        data: {
            email: employeeCredentials.email,
            password: employeeCredentials.password
        }
    });

    expect(loginResponse.status()).toBe(200);

    const loginData = await loginResponse.json();
    const token = loginData.token;

    // Submit leave request without reason
    const response = await request.post(`${API_URL}/api/leaves`, {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            leave_type: "CASUAL",
            start_date: "2026-12-20",
            end_date: "2026-12-21"
        }
    });

    // Validate error response
    expect(response.status()).toBe(400);

    const responseBody = await response.json();

    expect(responseBody.message).toBe("All fields required");

});

test("Leave API should reject an invalid date range", async ({ request }) => {

    // Step 1: Login
    const loginResponse = await request.post(`${API_URL}/api/login`, {
        data: {
            email: employeeCredentials.email,
            password: employeeCredentials.password
        }
    });

    expect(loginResponse.status()).toBe(200);

    const loginData = await loginResponse.json();
    const token = loginData.token;

    // Step 2: Send invalid date range
    const response = await request.post(`${API_URL}/api/leaves`, {

        headers: {
            Authorization: `Bearer ${token}`
        },

        data: {
            leave_type: "CASUAL",
            start_date: "2026-12-22",
            end_date: "2026-12-21",
            reason: "Invalid date range testing"
        }

    });

    // Step 3: Verify error response
    expect(response.status()).toBe(400);

    const responseBody = await response.json();

    expect(responseBody.message).toBe(
        "End date must not precede start date"
    );

    console.log("Validation Error:", responseBody.message);

});


test("Leave API should reject unauthenticated request", async ({ request }) => {

    // Submit a valid-looking request without an authentication token
    const response = await request.post(`${API_URL}/api/leaves`, {

        data: {
            leave_type: "CASUAL",
            start_date: "2026-12-22",
            end_date: "2026-12-23",
            reason: "Unauthenticated API testing"
        }

    });

    // Verify authentication failure
    expect(response.status()).toBe(401);

    const responseBody = await response.json();

    expect(responseBody.message).toBe("Please sign in");

    console.log("Authentication Error:", responseBody.message);

});


test("Employee should not be allowed to approve leave through API", async ({ request }) => {

    // STEP 1: Employee login
    const loginResponse = await request.post(`${API_URL}/api/login`, {
        data: {
            email: employeeCredentials.email,
            password: employeeCredentials.password
        }
    });

    expect(loginResponse.status()).toBe(200);

    const loginData = await loginResponse.json();
    const token = loginData.token;

    // STEP 2: Employee creates a leave request
    const start = new Date();
    start.setDate(start.getDate() + 1);

    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const leaveResponse = await request.post(`${API_URL}/api/leaves`, {
        headers: {
            Authorization: `Bearer ${token}`
        },
        data: {
            leave_type: "CASUAL",
            start_date: formatDate(start),
            end_date: formatDate(end),
            reason: `Authorization test ${Date.now()}`
        }
    });

    expect(leaveResponse.status()).toBe(201);

    const leaveData = await leaveResponse.json();

    // STEP 3: Employee attempts to approve their own leave
    const approveResponse = await request.patch(
        `${API_URL}/api/leaves/${leaveData.id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: {
                status: "APPROVED"
            }
        }
    );

    // STEP 4: Verify authorization failure
    expect(approveResponse.status()).toBe(403);

    const errorBody = await approveResponse.json();

    expect(errorBody.message).toBe("Admin access required");

    // STEP 5: Verify leave status remains PENDING
    const getResponse = await request.get(`${API_URL}/api/leaves`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const getBody = await getResponse.json();

    const createdLeave = getBody.leaves.find(
        (leave: { id: number }) => leave.id === leaveData.id
    );

    expect(createdLeave.status).toBe("PENDING");

    console.log("Authorization Error:", errorBody.message);
});

test("Admin should approve employee leave through API", async ({ request }) => {

    // 1. Employee login
    const employeeLogin = await request.post(`${API_URL}/api/login`, {
        data: {
            email: employeeCredentials.email,
            password: employeeCredentials.password
        }
    });

    expect(employeeLogin.status()).toBe(200);

    const employeeToken = (await employeeLogin.json()).token;

    // 2. Create leave request
    const start = new Date();
    start.setDate(start.getDate() + 1);

    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const reason = `Admin API Approval ${Date.now()}`;

    const leaveResponse = await request.post(`${API_URL}/api/leaves`, {
        headers: {
            Authorization: `Bearer ${employeeToken}`
        },
        data: {
            leave_type: "CASUAL",
            start_date: formatDate(start),
            end_date: formatDate(end),
            reason
        }
    });

    expect(leaveResponse.status()).toBe(201);

    const leaveData = await leaveResponse.json();

    // 3. Admin login
    const adminLogin = await request.post(`${API_URL}/api/login`, {
        data: {
            email: adminCredentials.email,
            password: adminCredentials.password
        }
    });

    expect(adminLogin.status()).toBe(200);

    const adminToken = (await adminLogin.json()).token;

    // 4. Admin approves leave
    const approveResponse = await request.patch(
        `${API_URL}/api/leaves/${leaveData.id}`,
        {
            headers: {
                Authorization: `Bearer ${adminToken}`
            },
            data: {
                status: "APPROVED"
            }
        }
    );

    expect(approveResponse.status()).toBe(200);

    // 5. Verify updated record
    const getResponse = await request.get(`${API_URL}/api/leaves`, {
        headers: {
            Authorization: `Bearer ${adminToken}`
        }
    });

    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();

    const approvedLeave = getBody.leaves.find(
        (leave: { id: number }) => leave.id === leaveData.id
    );

    expect(approvedLeave).toBeTruthy();
    expect(approvedLeave.status).toBe("APPROVED");

    console.log("Admin approved leave:", approvedLeave);
});

test("GET leaves API should return role-specific data", async ({ request }) => {

    // STEP 1: Employee login
    const employeeLogin = await request.post(`${API_URL}/api/login`, {
        data: {
            email: employeeCredentials.email,
            password: employeeCredentials.password
        }
    });

    expect(employeeLogin.status()).toBe(200);

    const employeeLoginBody = await employeeLogin.json();

    const employeeToken = employeeLoginBody.token;

    const employeeId = employeeLoginBody.user.employee_id;


    // STEP 2: Employee retrieves leave records
    const employeeResponse = await request.get(`${API_URL}/api/leaves`, {
        headers: {
            Authorization: `Bearer ${employeeToken}`
        }
    });

    expect(employeeResponse.status()).toBe(200);

    const employeeBody = await employeeResponse.json();

    expect(employeeBody.leaves.length).toBeGreaterThan(0);

    // Verify every returned record belongs to this employee
    for (const leave of employeeBody.leaves) {
        expect(leave.employee_id).toBe(employeeId);
    }

    console.log("Employee leave records:", employeeBody.leaves);


    // STEP 3: Admin login
    const adminLogin = await request.post(`${API_URL}/api/login`, {
        data: {
            email: adminCredentials.email,
            password: adminCredentials.password
        }
    });

    expect(adminLogin.status()).toBe(200);

    const adminLoginBody = await adminLogin.json();

    const adminToken = adminLoginBody.token;


    // STEP 4: Admin retrieves all leave records
    const adminResponse = await request.get(`${API_URL}/api/leaves`, {
        headers: {
            Authorization: `Bearer ${adminToken}`
        }
    });

    expect(adminResponse.status()).toBe(200);

    const adminBody = await adminResponse.json();

    expect(adminBody.leaves.length).toBeGreaterThanOrEqual(
        employeeBody.leaves.length
    );

    // Admin response should include employee names
    for (const leave of adminBody.leaves) {
        expect(leave.employee_name).toBeTruthy();
    }

    console.log("Admin leave records:", adminBody.leaves);
});