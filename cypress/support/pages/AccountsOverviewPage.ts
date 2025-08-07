import { BasePage } from './BasePage';

export class AccountsOverviewPage extends BasePage {
  private selectors = {
    transferFundsLink: 'a[href="transfer.htm"]',
    openNewAccountLink: 'a[href="openaccount.htm"]',
    accountsOverviewTitle: 'h1.title'
  };

  verifyAccountsOverviewPage() {
    cy.contains('Accounts Overview').should('be.visible');
    cy.url().should('include', '/overview.htm');
    return this;
  }

  clickTransferFunds() {
    cy.contains('Transfer Funds').click();
    return this;
  }

  clickOpenNewAccount() {
    cy.contains('Open New Account').click();
    return this;
  }
}