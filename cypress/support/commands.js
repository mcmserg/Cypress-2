// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
const selectors = require("../fixtures/selectors.json");

Cypress.Commands.add("login", (email, password) => {
  cy.get(selectors.login.email).type(email);
  cy.get(selectors.login.password).type(password);
  cy.contains("Авторизоваться").click();
});

Cypress.Commands.add("HomePageAdmin", () => {
  cy.contains("Администраторррская").should("be.visible");
  cy.contains("Идёмвкино").should("be.visible");
  cy.contains("Авторизоваться").should("be.visible");
});

Cypress.Commands.add("reservation", () => {
  cy.contains("Забронировать").click();
  cy.contains("Вы выбрали билеты:").should("be.visible");
});
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
