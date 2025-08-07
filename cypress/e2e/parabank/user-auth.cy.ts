/// <reference types="cypress" />

import { BaseTest, TestConstants } from '../../support';
import { UserInfo } from '../../fixtures/types';

describe('Parabank User Authentication', () => {
  let baseTest: BaseTest;
  let testUser: UserInfo;
  let testPassword: string;

  beforeEach(() => {
    baseTest = new BaseTest();
    testUser = baseTest.generateTestUser();
    testPassword = baseTest.getDefaultPassword();
  });
    
  it.skip('should successfully register a new user with valid information', () => {
    baseTest.registerNewUser(testUser, testPassword);
  });

  it('should successfully login with newly created user credentials', () => {
    cy.fixture(TestConstants.FIXTURES.CREATED_USER).then((createdUsers) => {
      const user = createdUsers[0];
      // Get password from environment variable for security
      const password = TestConstants.TEST_DATA.DEFAULT_PASSWORD;
      baseTest.loginWithCredentials(user.username, password);
    });
  });
});