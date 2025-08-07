export class TestDataHelper {
  static loadFixture(fixtureName: string): Promise<any> {
    return new Promise((resolve) => {
      cy.fixture(fixtureName).then((data) => {
        resolve(data);
      });
    });
  }

  static getCreatedUser(): Promise<any> {
    return new Promise((resolve) => {
      cy.fixture('createdUser').then((createdUsers) => {
        resolve(createdUsers[0]);
      });
    });
  }

  static getSecureCreatedUser(): Promise<any> {
    return new Promise((resolve) => {
      cy.fixture('createdUser').then((createdUsers) => {
        const user = createdUsers[0];
        // Add password from environment variable
        const secureUser = {
          username: user.username,
          password: Cypress.env('TEST_PASSWORD') || 'Test12345!'
        };
        resolve(secureUser);
      });
    });
  }

  static getUserPassword(): Promise<string> {
    return new Promise((resolve) => {
      cy.fixture('user').then((userData) => {
        resolve(userData.password);
      });
    });
  }
}