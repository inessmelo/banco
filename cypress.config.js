const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {

    // gravar videos de evidencia dos testes
    video: true,
    
    // pasta onde os videos serao salvos
    videosFolder: 'cypress/evidencias/videos',

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
