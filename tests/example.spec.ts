import { test, expect } from '../fixtures/uiFixtures';
import { loginTestCases } from '../test-data/loginData';

test.describe('Login scenarios', () => {
  for (const loginCase of loginTestCases) {
    test(loginCase.name, async ({ page, loginPage, productsPage }) => {
      await loginPage.open();
      await loginPage.login(loginCase.username, loginCase.password);

      if (loginCase.expectedResult === 'success') {
        await expect(page).toHaveURL(/inventory\.html/);
        await expect(productsPage.getProductsHeading()).toBeVisible();
      } else {
        await expect(loginPage.getLoginErrorMessage()).toHaveText(
          loginCase.expectedErrorMessage,
        );
      }
    });
  }
});
