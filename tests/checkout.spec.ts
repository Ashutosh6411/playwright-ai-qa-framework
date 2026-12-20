import { test, expect } from '../fixtures/uiFixtures';
import { cartTestData } from '../test-data/cartData';
import { checkoutTestData } from '../test-data/checkoutData';
import { loginTestData } from '../test-data/loginData';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage, productsPage, cartPage, checkoutPage }) => {
    await loginPage.open();
    await loginPage.login(
      loginTestData.usernames.standardUser,
      loginTestData.passwords.valid,
    );
    await productsPage.addProductToCart(cartTestData.product.id);
    await productsPage.openCart();
    await expect(cartPage.getProduct(cartTestData.product.name)).toBeVisible();
    await checkoutPage.proceedFromCart();
  });

  test('proceeds from the cart to checkout', async ({ checkoutPage }) => {
    await expect(checkoutPage.getInformationHeading()).toBeVisible();
  });

  test('submits valid customer information successfully', async ({ checkoutPage }) => {
    await checkoutPage.submitCustomerInformation(
      checkoutTestData.customer.firstName,
      checkoutTestData.customer.lastName,
      checkoutTestData.customer.postalCode,
    );

    await expect(checkoutPage.getOverviewHeading()).toBeVisible();
  });

  test('requires a first name', async ({ checkoutPage }) => {
    await checkoutPage.submitCustomerInformation(
      checkoutTestData.emptyValues.firstName,
      checkoutTestData.customer.lastName,
      checkoutTestData.customer.postalCode,
    );

    await expect(checkoutPage.getErrorMessage()).toHaveText(
      checkoutTestData.expectedErrors.firstNameRequired,
    );
  });

  test('requires a last name', async ({ checkoutPage }) => {
    await checkoutPage.submitCustomerInformation(
      checkoutTestData.customer.firstName,
      checkoutTestData.emptyValues.lastName,
      checkoutTestData.customer.postalCode,
    );

    await expect(checkoutPage.getErrorMessage()).toHaveText(
      checkoutTestData.expectedErrors.lastNameRequired,
    );
  });

  test('requires a postal code', async ({ checkoutPage }) => {
    await checkoutPage.submitCustomerInformation(
      checkoutTestData.customer.firstName,
      checkoutTestData.customer.lastName,
      checkoutTestData.emptyValues.postalCode,
    );

    await expect(checkoutPage.getErrorMessage()).toHaveText(
      checkoutTestData.expectedErrors.postalCodeRequired,
    );
  });

  test('shows the order overview', async ({ checkoutPage }) => {
    await checkoutPage.submitCustomerInformation(
      checkoutTestData.customer.firstName,
      checkoutTestData.customer.lastName,
      checkoutTestData.customer.postalCode,
    );

    await expect(checkoutPage.getOverviewHeading()).toBeVisible();
    await expect(
      checkoutPage.getOverviewProduct(cartTestData.product.name),
    ).toBeVisible();
    await expect(checkoutPage.getPaymentInformation()).toHaveText(
      checkoutTestData.expectedOverview.paymentInformation,
    );
    await expect(checkoutPage.getShippingInformation()).toHaveText(
      checkoutTestData.expectedOverview.shippingInformation,
    );
    await expect(checkoutPage.getOrderTotal()).toHaveText(
      checkoutTestData.expectedOverview.orderTotal,
    );
  });

  test('completes the order successfully', async ({ checkoutPage }) => {
    await checkoutPage.submitCustomerInformation(
      checkoutTestData.customer.firstName,
      checkoutTestData.customer.lastName,
      checkoutTestData.customer.postalCode,
    );
    await checkoutPage.finishOrder();

    await expect(checkoutPage.getConfirmationMessage()).toBeVisible();
    await expect(checkoutPage.getConfirmationMessage()).toHaveText(
      checkoutTestData.expectedConfirmation,
    );
  });
});
