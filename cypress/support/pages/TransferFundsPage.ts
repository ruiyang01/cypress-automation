import { BasePage } from './BasePage';

export class TransferFundsPage extends BasePage {
  private selectors = {
    amountInput: 'input[name="input"]',
    fromAccountDropdown: '#fromAccountId',
    toAccountDropdown: '#toAccountId',
    transferButton: 'input[value="Transfer"]'
  };

  fillTransferForm(amount: string, fromAccountIndex: number = 0, toAccountIndex: number = 1) {
    cy.get(this.selectors.amountInput).type(amount);
    cy.get(this.selectors.fromAccountDropdown).select(fromAccountIndex);
    cy.get(this.selectors.toAccountDropdown).select(toAccountIndex);
    return this;
  }

  clickTransferButton() {
    cy.get(this.selectors.transferButton).click();
    return this;
  }

  verifyTransferComplete(amount: string) {
    cy.contains('Transfer Complete!').should('be.visible');
    cy.contains(`$${amount}.00 has been transferred`).should('be.visible');
    return this;
  }

  verifyTransferPage() {
    cy.url().should('include', '/transfer.htm');
    return this;
  }
}