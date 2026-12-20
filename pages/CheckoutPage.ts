import { type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  private readonly checkoutButton: Locator;
  private readonly informationHeading: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly errorMessage: Locator;
  private readonly overviewHeading: Locator;
  private readonly paymentInformation: Locator;
  private readonly shippingInformation: Locator;
  private readonly orderTotal: Locator;
  private readonly finishButton: Locator;
  private readonly confirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.informationHeading = page.getByText('Checkout: Your Information', {
      exact: true,
    });
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.errorMessage = page.locator('[data-test="error"]');
    this.overviewHeading = page.getByText('Checkout: Overview', {
      exact: true,
    });
    this.paymentInformation = page.locator('[data-test="payment-info-value"]');
    this.shippingInformation = page.locator('[data-test="shipping-info-value"]');
    this.orderTotal = page.locator('[data-test="total-label"]');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
    this.confirmationMessage = page.getByText('Thank you for your order!', {
      exact: true,
    });
  }

  async proceedFromCart(): Promise<void> {
    await this.checkoutButton.click();
  }

  async submitCustomerInformation(
    firstName: string,
    lastName: string,
    postalCode: string,
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  getInformationHeading(): Locator {
    return this.informationHeading;
  }

  getErrorMessage(): Locator {
    return this.errorMessage;
  }

  getOverviewHeading(): Locator {
    return this.overviewHeading;
  }

  getOverviewProduct(productName: string): Locator {
    return this.page.getByText(productName, { exact: true });
  }

  getPaymentInformation(): Locator {
    return this.paymentInformation;
  }

  getShippingInformation(): Locator {
    return this.shippingInformation;
  }

  getOrderTotal(): Locator {
    return this.orderTotal;
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  getConfirmationMessage(): Locator {
    return this.confirmationMessage;
  }
}
