const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "a2wgby",
  defaultCommandTimeout: 6000,
  reporter: "cypress-mochawesome-reporter",

  env: {
    url: "https://rahulshettyacademy.com",
  },
  retries: {
    runMode: 1,
  },
  projectId: "a2wgby",

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require("cypress-mochawesome-reporter/plugin")(on);
    },
    specPattern: "cypress/integration/examples/*.js",
  },
});
//npx cypress run --record --key 8154d56d-c8e2-4a83-bcff-bcfec2b801bf
