import { faker } from '@faker-js/faker';
import { UserInfo } from '../../fixtures/types';

export class UserDataFactory {
  static generateRandomUser(): UserInfo {
    return {
      name: faker.name.firstName(),
      lname: faker.name.lastName(), 
      city: faker.address.cityName(),
      phone: faker.phone.number('############'),
      zipCode: faker.address.zipCode('#####'),
      email: faker.internet.email(),
      state: faker.address.state(),
      street: faker.address.streetAddress(),
      ssn: faker.phone.number('#####')
    };
  }

  static generateUserWithCustomData(overrides: Partial<UserInfo>): UserInfo {
    const defaultUser = this.generateRandomUser();
    return { ...defaultUser, ...overrides };
  }

  static getDefaultPassword(): string {
    return '1234asdf';
  }

  static createUserCredentials(user: UserInfo, password: string = this.getDefaultPassword()) {
    return {
      username: user.email,
      password: password
    };
  }

  static saveCreatedUser(user: UserInfo, password: string = this.getDefaultPassword()) {
    const credentials = this.createUserCredentials(user, password);
    // Only save username, password retrieved from environment
    const secureUser = [{ username: credentials.username }];
    cy.writeFile('cypress/fixtures/createdUser.json', secureUser);
    return credentials;
  }
}