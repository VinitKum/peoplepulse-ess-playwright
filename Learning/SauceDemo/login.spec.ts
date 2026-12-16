import { test, expect } from './test-fixtures';
import users from '../../test-data/credentials';

test.describe('Login scenarios', () => {
  test('valid user can log in', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await inventoryPage.expectLoaded();
  });

  test('invalid user sees an error message', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);

    await loginPage.expectError('Username and password do not match');
  });
});
