
import { test, expect } from "@playwright/test";

test("ESS backend health API should return success", async ({ request }) => {

    // Send GET request
    const response = await request.get(
        "http://localhost:4000/api/health"
    );

    // Verify HTTP status
    expect(response.status()).toBe(200);

    // Verify response body
    const responseBody = await response.json();

    expect(responseBody.status).toBe("ok");

    console.log("API Response:", responseBody);

});
