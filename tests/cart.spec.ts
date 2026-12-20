import { test, expect } from '../fixtures/uiFixtures';
import { cartTestData } from '../test-data/cartData';
import { loginTestData } from '../test-data/loginData';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(
      loginTestData.usernames.standardUser,
      loginTestData.passwords.valid,
    );
  });

  test('products page is displayed after login', async ({ productsPage }) => {
    await expect(productsPage.getProductsHeading()).toBeVisible();
  });

  test('adds one product to the cart', async ({ productsPage }) => {
    await productsPage.addProductToCart(cartTestData.product.id);

    await expect(
      productsPage.getRemoveProductButton(cartTestData.product.id),
    ).toBeVisible();
  });

  test('cart badge displays the correct item count', async ({ productsPage }) => {
    await productsPage.addProductToCart(cartTestData.product.id);

    await expect(productsPage.getCartBadge()).toHaveText(
      String(cartTestData.expectedItemCount),
    );
  });

  test('cart contains the selected product', async ({ productsPage, cartPage }) => {
    await productsPage.addProductToCart(cartTestData.product.id);
    await productsPage.openCart();

    await expect(cartPage.getProduct(cartTestData.product.name)).toBeVisible();
  });

  test('removes a product from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.addProductToCart(cartTestData.product.id);
    await productsPage.openCart();
    await cartPage.removeProduct(cartTestData.product.id);

    await expect(cartPage.getProduct(cartTestData.product.name)).toBeHidden();
  });

  test('cart is empty after removing the product', async ({ productsPage, cartPage }) => {
    await productsPage.addProductToCart(cartTestData.product.id);
    await productsPage.openCart();
    await cartPage.removeProduct(cartTestData.product.id);

    await expect(cartPage.getCartItems()).toHaveCount(
      cartTestData.expectedEmptyItemCount,
    );
  });
});
