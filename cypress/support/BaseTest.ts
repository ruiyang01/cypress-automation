import { HomePage, RegisterPage, AccountsOverviewPage, TransferFundsPage, OpenNewAccountPage } from './pages';
import { UserDataFactory } from './helpers';
import { UserInfo } from '../fixtures/types';
import { TestConstants } from './constants';

export class BaseTest {
  public homePage: HomePage;
  public registerPage: RegisterPage;
  public accountsOverviewPage: AccountsOverviewPage;
  public transferFundsPage: TransferFundsPage;
  public openNewAccountPage: OpenNewAccountPage;

  constructor() {
    this.homePage = new HomePage();
    this.registerPage = new RegisterPage();
    this.accountsOverviewPage = new AccountsOverviewPage();
    this.transferFundsPage = new TransferFundsPage();
    this.openNewAccountPage = new OpenNewAccountPage();
  }

  public generateTestUser(): UserInfo {
    return UserDataFactory.generateRandomUser();
  }

  public getDefaultPassword(): string {
    return TestConstants.TEST_DATA.DEFAULT_PASSWORD;
  }

  public registerNewUser(user: UserInfo, password: string) {
    this.homePage
      .visitHomePage()
      .clickRegisterLink();

    this.registerPage
      .verifyRegisterPage()
      .fillRegistrationForm(user, password)
      .clickRegisterButton()
      .verifyRegistrationSuccess();

    return UserDataFactory.saveCreatedUser(user, password);
  }

  public loginWithCredentials(username: string, password: string) {
    this.homePage
      .visitHomePage()
      .login(username, password);

    this.accountsOverviewPage.verifyAccountsOverviewPage();
  }
}