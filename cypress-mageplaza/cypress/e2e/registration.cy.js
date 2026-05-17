import { randomUser } from '../support/testData';

describe('Registration API Tests', () => {
  it('Registration with valid data', () => {
    const user = randomUser();

    cy.apiRegisterUser(user).then((res) => {
      cy.log(JSON.stringify(res.body));

      expect(res.status, 'registration request should not be blocked').to.be.oneOf([200, 201]);
      expect(res.body).to.have.property('id');
      expect(res.body.email).to.eq(user.email);
    });
  });

  it('Registration with invalid or duplicate data', () => {
    const user = randomUser();

    cy.apiRegisterUser(user).then((res) => {
      cy.log(JSON.stringify(res.body));

      expect(res.status, 'first registration request should not be blocked').to.be.oneOf([200, 201]);
    });

    cy.apiRegisterUser(user).then((res) => {
      expect(res.status).to.eq(400);
      expect(res.body).to.have.property('message');
    });
  });
});
