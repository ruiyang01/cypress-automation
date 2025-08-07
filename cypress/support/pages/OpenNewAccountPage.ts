import { BasePage } from './BasePage';

export class OpenNewAccountPage extends BasePage {
  private selectors = {
    accountTypeDropdown: '#type',
    fromAccountDropdown: '#fromAccountId',
    openAccountButton: 'input[value="Open New Account"]',
    successMessage: '#openAccountResult',
    newAccountNumber: '#newAccountId'
  };

  verifyOpenNewAccountPage() {
    cy.url().should('include', '/openaccount.htm');
    cy.contains('Open New Account').should('be.visible');
    return this;
  }

  selectAccountType(accountType: string = 'CHECKING') {
    cy.get(this.selectors.accountTypeDropdown).select(accountType);
    return this;
  }

  selectFromAccount(accountIndex: number = 0) {
    cy.get(this.selectors.fromAccountDropdown).select(accountIndex);
    return this;
  }

  clickOpenAccountButton() {
    cy.get(this.selectors.openAccountButton).click();
    return this;
  }

  verifyAccountCreated() {
    cy.get(this.selectors.successMessage).should('be.visible');
    cy.contains('Congratulations, your account is now open.').should('be.visible');
    return this;
  }

  getNewAccountNumber() {
    return cy.get(this.selectors.newAccountNumber);
  }

  openNewAccount(accountType: string = 'CHECKING', fromAccountIndex: number = 0) {
    this.selectAccountType(accountType)
        .selectFromAccount(fromAccountIndex)
        .clickOpenAccountButton()
        .verifyAccountCreated();
    return this;
  }
}