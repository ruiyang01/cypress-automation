export const TestConstants = {
  URLS: {
    BASE_URL: 'https://parabank.parasoft.com/parabank',
    HOME_PAGE: '/index.htm',
    REGISTER_PAGE: '/register.htm',
    OVERVIEW_PAGE: '/overview.htm',
    TRANSFER_PAGE: '/transfer.htm'
  },
  
  FIXTURES: {
    USER_DATA: 'user',
    CREATED_USER: 'createdUser'
  },
  
  TEST_DATA: {
    DEFAULT_PASSWORD: Cypress.env('TEST_PASSWORD'),
    DEFAULT_TRANSFER_AMOUNT: '10'
  },
  
  MESSAGES: {
    REGISTRATION_SUCCESS: 'Your account was created successfully. You are now logged in.',
    TRANSFER_COMPLETE: 'Transfer Complete!',
    ACCOUNTS_OVERVIEW: 'Accounts Overview'
  }
};