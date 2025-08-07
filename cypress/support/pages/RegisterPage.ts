import { BasePage } from './BasePage';
import { UserInfo } from '../../fixtures/types';

export class RegisterPage extends BasePage {
  private selectors = {
    firstNameInput: 'input[name="customer.firstName"]',
    lastNameInput: 'input[name="customer.lastName"]',
    streetInput: 'input[name="customer.address.street"]',
    cityInput: 'input[name="customer.address.city"]',
    stateInput: 'input[name="customer.address.state"]',
    zipCodeInput: 'input[name="customer.address.zipCode"]',
    phoneInput: 'input[name="customer.phoneNumber"]',
    ssnInput: 'input[name="customer.ssn"]',
    usernameInput: 'input[name="customer.username"]',
    passwordInput: 'input[name="customer.password"]',
    confirmPasswordInput: 'input[name="repeatedPassword"]',
    registerButton: 'input[value="Register"]'
  };

  fillRegistrationForm(user: UserInfo, password: string) {
    cy.get(this.selectors.firstNameInput).type(user.name);
    cy.get(this.selectors.lastNameInput).type(user.lname);
    cy.get(this.selectors.streetInput).type(user.street);
    cy.get(this.selectors.cityInput).type(user.city);
    cy.get(this.selectors.stateInput).type(user.state);
    cy.get(this.selectors.zipCodeInput).type(user.zipCode);
    cy.get(this.selectors.phoneInput).type(user.phone);
    cy.get(this.selectors.ssnInput).type(user.ssn);
    cy.get(this.selectors.usernameInput).type(user.email);
    cy.get(this.selectors.passwordInput).type(password);
    cy.get(this.selectors.confirmPasswordInput).type(password);
    return this;
  }

  clickRegisterButton() {
    cy.get(this.selectors.registerButton).click();
    return this;
  }

  verifyRegistrationSuccess() {
    cy.contains('Your account was created successfully. You are now logged in.').should('be.visible');
    return this;
  }

  verifyRegisterPage() {
    cy.url().should('include', '/register.htm');
    return this;
  }
}