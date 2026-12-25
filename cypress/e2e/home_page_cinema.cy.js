describe("Main page", () => {
  const loginData = require("../fixtures/login.json");

  // проверки корректности отображения главной страницы
  it("Checking the main page", () => {
    cy.visit("/");
    cy.HomePageAdmin();
  });

  // проверка авторизации валидными данными
  it("admin login", () => {
    const { email, password } = loginData.happyPath;
    cy.visit("/");
    cy.HomePageAdmin();
    cy.login(email, password);
    cy.contains("Управление залами").should("be.visible");
  });

  // проверка невалидных данных
  it("admin invalid login", () => {
    const { email, password } = loginData.sadPath;
    cy.visit("/");
    cy.HomePageAdmin();
    cy.login(email, password);
    cy.contains("Ошибка авторизации!").should("be.visible");
  });
});
