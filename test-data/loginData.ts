export const loginTestData = {
  usernames: {
    standardUser: 'standard_user',
    lockedOutUser: 'locked_out_user',
  },
  passwords: {
    valid: 'secret_sauce',
    invalid: 'wrong_password',
  },
  emptyValues: {
    username: '',
    password: '',
  },
  expectedErrors: {
    invalidPassword:
      'Epic sadface: Username and password do not match any user in this service',
    emptyUsername: 'Epic sadface: Username is required',
    emptyPassword: 'Epic sadface: Password is required',
    lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
  },
};

type LoginTestCase =
  | {
      name: string;
      username: string;
      password: string;
      expectedResult: 'success';
    }
  | {
      name: string;
      username: string;
      password: string;
      expectedResult: 'error';
      expectedErrorMessage: string;
    };

export const loginTestCases: LoginTestCase[] = [
  {
    name: 'successful login shows the inventory page',
    username: loginTestData.usernames.standardUser,
    password: loginTestData.passwords.valid,
    expectedResult: 'success',
  },
  {
    name: 'invalid password shows an error message',
    username: loginTestData.usernames.standardUser,
    password: loginTestData.passwords.invalid,
    expectedResult: 'error',
    expectedErrorMessage: loginTestData.expectedErrors.invalidPassword,
  },
  {
    name: 'empty username shows an error message',
    username: loginTestData.emptyValues.username,
    password: loginTestData.passwords.valid,
    expectedResult: 'error',
    expectedErrorMessage: loginTestData.expectedErrors.emptyUsername,
  },
  {
    name: 'empty password shows an error message',
    username: loginTestData.usernames.standardUser,
    password: loginTestData.emptyValues.password,
    expectedResult: 'error',
    expectedErrorMessage: loginTestData.expectedErrors.emptyPassword,
  },
  {
    name: 'locked-out user sees an error message',
    username: loginTestData.usernames.lockedOutUser,
    password: loginTestData.passwords.valid,
    expectedResult: 'error',
    expectedErrorMessage: loginTestData.expectedErrors.lockedOutUser,
  },
];
