const selectors = require("../fixtures/selectors.json");
const loginData = require("../fixtures/login.json");
const bookingData = require("../fixtures/booking.json");

describe("Booking a film", () => {
  let hallName;

  it("books a film in a hall taken from admin", () => {
    const { email, password } = loginData.happyPath;

    cy.visit("/");
    cy.HomePageAdmin();
    cy.login(email, password);
    cy.contains("Управление залами").should("be.visible");

    // Переход в сетку сеансов
    cy.contains("Сетка сеансов").click();
    cy.get("#grid-session header.conf-step__header").click();

    // Проверяем, что фильм есть в админке
    cy.contains("h3.conf-step__movie-title", bookingData.movieTitle).should(
      "be.visible",
    );

    // Получаем название зала, где стоит этот фильм

    cy.contains(".conf-step__seances-movie", bookingData.movieTitle)
      .should("be.visible")
      .closest(".conf-step__seances-hall")
      .find("h3.conf-step__seances-title")
      .invoke("text")
      .then((text) => {
        hallName = text.trim();
        cy.log(`Hall from admin: ${hallName}`);
      });

    // Клиентская часть
    cy.visit("https://qamid.tmweb.ru/client/index.php");
    cy.contains("Достать ножи").click();
    cy.get('a[data-seance-id="245"]').click();
    cy.get("div:nth-child(4) span:nth-child(6)").click();
    cy.reservation();
  });
});
