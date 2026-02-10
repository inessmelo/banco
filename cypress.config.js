const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || 'http://localhost:8080',

    // gravar videos de evidencia dos testes
    video: true,

    // pasta onde os videos serao salvos
    videosFolder: 'cypress/evidencias/videos',

    // Relatorio de teste em Mochawesome no HTML
    reporter: 'cypress-mochawesome-reporter',

    // Relatorio de teste em Allura em HMTL


    setupNodeEvents(on, config) {
      // implement node event listeners here

      // Relatorio em Mochawesome
      require('cypress-mochawesome-reporter/plugin')(on)

    },
  },
});
