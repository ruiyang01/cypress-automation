/// <reference types="cypress" />

import { BaseTest, TestConstants } from '../../support';

describe('Parabank Account Operations', () => {
  let baseTest: BaseTest;

  beforeEach(() => {
    baseTest = new BaseTest();
  });

  it('should successfully open a new checking account', () => {
    cy.fixture(TestConstants.FIXTURES.CREATED_USER).then((createdUsers) => {
      const user = createdUsers[0];
      const password = TestConstants.TEST_DATA.DEFAULT_PASSWORD;
      
      baseTest.loginWithCredentials(user.username, password);
      
      baseTest.accountsOverviewPage
        .verifyAccountsOverviewPage()
        .clickOpenNewAccount();
      
      baseTest.openNewAccountPage
        .verifyOpenNewAccountPage()
        .openNewAccount('CHECKING', 0);
    });
  });

  it('should successfully open a new savings account', () => {
    cy.fixture(TestConstants.FIXTURES.CREATED_USER).then((createdUsers) => {
      const user = createdUsers[0];
      const password = TestConstants.TEST_DATA.DEFAULT_PASSWORD;
      
      baseTest.loginWithCredentials(user.username, password);
      
      baseTest.accountsOverviewPage
        .verifyAccountsOverviewPage()
        .clickOpenNewAccount();
      
      baseTest.openNewAccountPage
        .verifyOpenNewAccountPage()
        .openNewAccount('SAVINGS', 0);
    });
  });

  it('should display account information after creation', () => {
    cy.fixture(TestConstants.FIXTURES.CREATED_USER).then((createdUsers) => {
      const user = createdUsers[0];
      const password = TestConstants.TEST_DATA.DEFAULT_PASSWORD;
      
      baseTest.loginWithCredentials(user.username, password);
      
      baseTest.accountsOverviewPage
        .verifyAccountsOverviewPage()
        .clickOpenNewAccount();
      
      baseTest.openNewAccountPage
        .verifyOpenNewAccountPage()
        .openNewAccount('CHECKING', 0);

      // Verify account details are shown
      baseTest.openNewAccountPage.getNewAccountNumber().should('be.visible');
      cy.contains('Account Type: CHECKING').should('be.visible');
    });
  });
});