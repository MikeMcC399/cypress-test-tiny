const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,
  defaultBrowser: 'chrome',
  e2e: {
    supportFile: false,
  },
});
