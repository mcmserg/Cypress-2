# Cypress UI-тесты для приложения «Идёмвкино»

Домашнее задание: автоматизация UI-тестов админки и клиентской части
https://qamid.tmweb.ru с помощью Cypress.

## Стек
- Cypress
- JavaScript
- Node.js

## Установка и запуск

```bash
npm install
npx cypress open
npx cypress run
```

## Структура

```text
Cypress_2.2/
├── cypress/
│   ├── e2e/
│   │   ├── home_page_cinema.cy.js
│   │   └── movie booking.cy.js
│   ├── fixtures/
│   │   ├── login.json
│   │   ├── selectors.json
│   │   └── booking.json
│   └── support/
│       └── commands.js
├── cypress.config.js
├── package.json
└── README.md
```

    


    ## Что покрыто

- Главная страница админки — отображение заголовка и формы логина.
- Логин в админку:
  - happy path (валидные данные из login.json);
  - sad path (неверные данные → «Ошибка авторизации!»).
- Бронирование фильма «Достать ножи»:
  - получение названия зала из админки;
  - выбор зала/сеанса/места в клиентской части;
  - подтверждение бронирования.

## Фикстуры

- login.json — данные happy/sad path;
- selectors.json — CSS-селекторы;
- booking.json — название фильма.

## Кастомные команды

- cy.login(email, password)
- cy.HomePageAdmin()
- cy.reservation()

## Issues

- Опечатка в заголовке админки: «Администраторррская» вместо «Администраторская».
- «Сетка сеансов» раскрывается только со второго клика.

