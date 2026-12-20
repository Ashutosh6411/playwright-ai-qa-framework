export const checkoutTestData = {
  customer: {
    firstName: 'Test',
    lastName: 'Customer',
    postalCode: '12345',
  },
  emptyValues: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
  expectedErrors: {
    firstNameRequired: 'Error: First Name is required',
    lastNameRequired: 'Error: Last Name is required',
    postalCodeRequired: 'Error: Postal Code is required',
  },
  expectedOverview: {
    paymentInformation: 'SauceCard #31337',
    shippingInformation: 'Free Pony Express Delivery!',
    orderTotal: 'Total: $32.39',
  },
  expectedConfirmation: 'Thank you for your order!',
};
