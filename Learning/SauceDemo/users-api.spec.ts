import { test, expect } from '@playwright/test';

const apiBaseUrl = process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com';

test.describe('Users API', () => {
  test('GET user returns expected user data', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/users/1`);

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.name).toBeTruthy();
    expect(user.email).toContain('@');
  });

  test('POST user returns a created resource', async ({ request }) => {
    const payload = {
      name: 'Playwright Learner',
      username: 'pw_learner',
      email: 'learner@example.com'
    };

    const response = await request.post(`${apiBaseUrl}/users`, { data: payload });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.email).toBe(payload.email);
  });
});
