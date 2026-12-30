# SauceDemo Playwright Tests

Automated end-to-end tests for the [SauceDemo](https://www.saucedemo.com) practice shop, written with Playwright and TypeScript.

## What's tested

- **Login** (`tests/login.spec.ts`): valid login, wrong password, locked-out user
- **Cart** (`tests/cart.spec.ts`): add an item, remove an item, item appears in the cart
- **Checkout** (`tests/checkout.spec.ts`): full purchase from login to order confirmation

The tests run in Chromium, Firefox, and WebKit.

## Setup and run

Requires [Node.js](https://nodejs.org).

```bash
npm install
npx playwright install
npx playwright test
```

To open the HTML report after a run:

```bash
npx playwright show-report
```

## Project structure

```
tests/
  login.spec.ts       login tests
  cart.spec.ts        cart tests
  checkout.spec.ts    checkout test
  pages/
    LoginPage.ts      Page Object: login steps live here once
playwright.config.ts  Playwright settings
```

I used a Page Object (`LoginPage`) so the login steps are written once and reused by every test, instead of being copied into each file.

## Known issue
In WebKit, the First Name field on the checkout form is occasionally cleared right after it is filled, which makes the checkout test flaky.

## What I learned

- Locators: Playwright's text locators match substrings and ignore case by default. My test still passed with 'Usernam' instead of 'Username', so I learned to use exact: true when precision matters.
-  Debugging: The error output shows the failing line and what it expected versus what it got. When I changed an expected badge count from '1' to '2', the report showed expected 2, received 1, which made the cause obvious.
- Test design: I moved the repeated login steps into a LoginPage Page Object, so each test calls login(username, password) instead of repeating the same lines.
- beforeEach: I used `test.beforeEach` to run shared setup, such as opening the login page, once before every test in a file. Each test now contains only the steps that are specific to it.

## Next steps

- API tests with Playwright
- Run the tests automatically with GitHub Actions
