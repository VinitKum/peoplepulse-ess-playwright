import { test, expect } from './test-fixtures';
import users from '../../test-data/credentials';

test('user can add an item to the cart', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(users.validUser.username, users.validUser.password);
  await inventoryPage.expectLoaded();

  await inventoryPage.addFirstItemToCart();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await inventoryPage.openCart();
  await expect(page.locator('.cart_item')).toHaveCount(1);
});
