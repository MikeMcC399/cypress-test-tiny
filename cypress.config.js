const { defineConfig } = require("cypress");

module.exports = defineConfig({
  defaultBrowser: 'chrome',
  experimentalWebKitSupport: true,
  fixturesFolder: false,
  e2e: {
    supportFile: false,
    baseUrl: 'http://localhost:3000',
  },
});
