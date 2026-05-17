/**
 * Register a customer through the Magento API.
 */
Cypress.Commands.add('apiRegisterUser', ({ firstName, lastName, email, password }) => {
  return cy.request({
    method: 'POST',
    url: '/rest/V1/customers',
    headers: { 'Content-Type': 'application/json' },
    body: {
      customer: {
        email,
        firstname: firstName,
        lastname: lastName,
        store_id: 1,
        website_id: 1,
      },
      password,
    },
    failOnStatusCode: false,
  });
});

/**
 * Login a customer through the Magento API.
 */
Cypress.Commands.add('apiLoginUser', ({ email, password }) => {
  return cy.request({
    method: 'POST',
    url: '/rest/V1/integration/customer/token',
    headers: { 'Content-Type': 'application/json' },
    body: {
      username: email,
      password,
    },
    failOnStatusCode: false,
  });
});
