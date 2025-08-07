export class BasePage {
  protected baseUrl = 'https://parabank.parasoft.com/parabank';

  visit(path: string = '') {
    cy.visit(`${this.baseUrl}${path}`);
    return this;
  }

  waitForPageLoad() {
    cy.get('body').should('be.visible');
    return this;
  }

  verifyUrl(expectedPath: string) {
    cy.url().should('include', expectedPath);
    return this;
  }

  verifyElementVisible(selector: string) {
    cy.get(selector).should('be.visible');
    return this;
  }

  verifyTextVisible(text: string) {
    cy.contains(text).should('be.visible');
    return this;
  }
}