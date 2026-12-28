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
In WebKit, the First Name field on the checkout form is occasionally cleared right after it is filled, which makes the checkout test flaky after running the test on repeat for 20 times. I am still looking for a way to make the test stable.

## What I learned

- After writing the test, I've learned on the locators that it matches the substring by default and would ignore the case sensitivity of it. In such even by missing the last letter of the variable that has been used it would still read the full variable as it contains its piece of the variable, such as using "Usernam" to use the variable "Username".
-  About debugging, it is very useful after running the test as it shows which line has the error, it also shows what error it got. One error that I deliberately done and had debugged was the expectation of having '2' instead of '1', after running the test it shows that the expectation was '2' but the icon was only displaying '1' which makes the debugging easier and understandble.
- [One thing about test design, for example why the repeated login steps moved into a Page Object] The reason why the login steps was moved into a Page Object was so that the test cases would be cleaner, instead of having to repeatedly write the username and password placeholder and the website I can just call on the LoginPage to just insert just the credentials.

## Next steps

- API tests with Playwright
- Run the tests automatically with GitHub Actions