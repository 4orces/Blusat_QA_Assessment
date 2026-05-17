import { DEFAULT_PASSWORD, randomUser } from '../support/testData';

describe('Login API Tests', () => {
  let user;

  before(() => {
    user = randomUser();

    cy.apiRegisterUser(user).then((res) => {
      expect(res.status).to.be.oneOf([200, 201]);
    });
  });

  it('Login with valid credentials', () => {
    cy.apiLoginUser({
      email: user.email,
      password: DEFAULT_PASSWORD,
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.be.a('string');
      expect(res.body).to.not.be.empty;
    });
  });

  it('Login with invalid credentials', () => {
    cy.apiLoginUser({
      email: user.email,
      password: 'WrongPassword1!!!',
    }).then((res) => {
      expect(res.status).to.eq(401);
      expect(res.body).to.have.property('message');
    });
  });
});
