const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "zukear",
  e2e: {
    baseUrl: "https://qamid.tmweb.ru/admin/",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
