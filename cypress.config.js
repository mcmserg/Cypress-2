const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "m6556r",
  e2e: {
    baseUrl: "https://qamid.tmweb.ru/admin/",
    supportFile: "cypress/support/e2e.js",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
