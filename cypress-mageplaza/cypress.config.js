const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://osc-ultimate-demo.mageplaza.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    retries: {
      runMode: 1,
      openMode: 0,
    },
    env: {
      apiUrl: 'https://osc-ultimate-demo.mageplaza.com',
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
