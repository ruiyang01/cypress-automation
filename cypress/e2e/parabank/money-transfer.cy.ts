/// <reference types="cypress" />

import { BaseTest, TestConstants } from '../../support';

describe('Parabank Money Transfer', () => {
  let baseTest: BaseTest;

  beforeEach(() => {
    baseTest = new BaseTest();
  });

  it('should successfully transfer money between bank accounts', () => {
    const transferAmount = TestConstants.TEST_DATA.DEFAULT_TRANSFER_AMOUNT;
    
    cy.fixture(TestConstants.FIXTURES.CREATED_USER).then((createdUsers) => {
      const user = createdUsers[0];
      const password = TestConstants.TEST_DATA.DEFAULT_PASSWORD;
      
      baseTest.loginWithCredentials(user.username, password);
      
      baseTest.accountsOverviewPage
        .verifyAccountsOverviewPage()
        .clickTransferFunds();
      
      baseTest.transferFundsPage
        .fillTransferForm(transferAmount)
        .clickTransferButton()
        .verifyTransferComplete(transferAmount);
    });
  });

  it('should navigate to transfer funds page successfully', () => {
    cy.fixture(TestConstants.FIXTURES.CREATED_USER).then((createdUsers) => {
      const user = createdUsers[0];
      const password = TestConstants.TEST_DATA.DEFAULT_PASSWORD;
      
      baseTest.loginWithCredentials(user.username, password);
      
      baseTest.accountsOverviewPage
        .verifyAccountsOverviewPage()
        .clickTransferFunds();
      
      // Verify we're on the transfer page
      cy.url().should('include', '/transfer.htm');
      cy.contains('Transfer Funds').should('be.visible');
    });
  });

  it('should transfer custom amount between accounts', () => {
    const customAmount = '25';
    
    cy.fixture(TestConstants.FIXTURES.CREATED_USER).then((createdUsers) => {
      const user = createdUsers[0];
      const password = TestConstants.TEST_DATA.DEFAULT_PASSWORD;
      
      baseTest.loginWithCredentials(user.username, password);
      
      baseTest.accountsOverviewPage
        .verifyAccountsOverviewPage()
        .clickTransferFunds();
      
      baseTest.transferFundsPage
        .fillTransferForm(customAmount)
        .clickTransferButton()
        .verifyTransferComplete(customAmount);
    });
  });
});