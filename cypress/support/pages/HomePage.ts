import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private selectors = {
    registerLink: 'a[href="register.htm"]',
    usernameInput: 'input[name="username"]',
    passwordInput: 'input[name="password"]',
    loginButton: 'input[value="Log In"]'
  };

  visitHomePage() {
    return this.visit('/index.htm');
  }

  clickRegisterLink() {
    cy.contains('Register').click();
    return this;
  }

  login(username: string, password: string) {
    cy.get(this.selectors.usernameInput).type(username);
    cy.get(this.selectors.passwordInput).type(password);
    cy.get(this.selectors.loginButton).click();
    return this;
  }

  verifyHomePage() {
    cy.url().should('include', '/index.htm');
    return this;
  }
}