# TTACart – Playwright Test Automation Framework
[![Playwright Tests](https://github.com/jayukanna/ttacart-playwright-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/jayukanna/ttacart-playwright-framework/actions/workflows/playwright.yml)

📊 **[View the latest test report](https://jayukanna.github.io/ttacart-playwright-framework/)**

End-to-end UI test automation for **TTACart**, a practice e-commerce app from The Testing Academy, built with **Playwright** and **TypeScript** using the **Page Object Model (POM)** and **custom fixtures**.

**Application under test:** https://app.thetestingacademy.com/playwright/ttacart/

---

## What this project covers

Three automated tests in two spec files:

1. **Login to checkout – end to end** (`shopping.spec.ts`) – one complete purchase journey, from login to logout, with one `test.step` per test case (TC01–TC07).
2. **Locked-out user – verify error message** (`login.spec.ts`) – negative login test (TC08).
3. **Wrong password – verify error message** (`login.spec.ts`) – negative login test (TC09).

| ID   | Test case                                  | Tags                      | Status        |
|------|--------------------------------------------|---------------------------|---------------|
| TC01 | Login with a valid user                    | `@smoke` `@regression`    | ✅ Automated  |
| TC02 | Add TTA Fleece Jacket to cart              | `@smoke` `@regression`    | ✅ Automated  |
| TC03 | Verify product details in cart             | `@smoke` `@regression`    | ✅ Automated  |
| TC04 | Enter checkout information                 | `@smoke` `@regression`    | ✅ Automated  |
| TC05 | Verify checkout overview and total amount  | `@smoke` `@regression`    | ✅ Automated  |
| TC06 | Complete the order                         | `@smoke` `@regression`    | ✅ Automated  |
| TC07 | Logout                                     | `@smoke` `@regression`    | ✅ Automated  |
| TC08 | Login with a locked-out user (negative)    | `@regression`             | ✅ Automated  |
| TC09 | Login with a wrong password (negative)     | `@regression`             | ✅ Automated  |

Full test case details (Given / When / Then) are in [`docs/test-cases.md`](docs/test-cases.md).

---

## Tech stack

- **Playwright Test** – test runner, browser automation, assertions, HTML report
- **TypeScript**
- **Node.js / npm**
- **dotenv** – reads the password from a local `.env` file
- Browser: **Chromium** (Desktop Chrome)

---

## Framework design

### Page Object Model

Each screen of the app has its own class in `/pages`. A page class holds:

- **Locators** – how to find elements on that screen (defined once, in the constructor)
- **Actions** – what a user can do on that screen (methods such as `login()` or `enterCheckoutInformation()`)

All page classes **extend `BasePage`**, which stores the Playwright `page` once, so each page class does not have to declare it again. Shared helpers can be added to `BasePage` later.

The tests in `/tests` only describe the user journey and the expected results. If a locator changes in the app, it is fixed in one page class instead of in every test.

### Custom fixtures

`fixtures/fixtures.ts` extends Playwright's `test` with one fixture per page object (`loginPage`, `inventoryPage`, `verifyCart`, `checkoutPage`, `checkoutOverview`, `checkoutComplete`, `burgerMenuAndLogout`).

Instead of creating page objects inside every test (`new Loginpage(page)`), a test asks for the pages it needs and receives them ready to use:

```ts
import { test, expect } from '../fixtures/fixtures';

test('Wrong Password - Verify error message', async ({ loginPage }) => {
  await loginPage.goto();
  // ...
});
```

### Test data

Test data is kept out of the test code, in `/test-data`:

- `users.json` – user names (standard user, locked-out user)
- `checkout.json` – checkout details (first name, last name, PIN code)

### Secrets

The password is **not** stored in the code or in Git. It is read from a local `.env` file (`process.env.TTA_PASSWORD`). The `.env` file is listed in `.gitignore`; `.env.example` shows which values are needed.

### Tags

Tests are tagged so a subset can be run:

- `@smoke` – the most important journey (login to checkout)
- `@regression` – all tests

### Configuration

Set once in `playwright.config.ts`:

- `baseURL` – the application URL; page objects navigate with `page.goto('')`, so a change of environment means changing one line
- `retries: 1` – a failed test is retried once
- Screenshot and video **only on failure**, trace **on the first retry** – evidence is kept for failures without slowing down passing runs

### Locator strategy

1. `getByRole` for interactive elements (buttons, textboxes), the way a user sees them
2. `data-test` attributes for text and labels with no accessible role

---

## Project structure

```
ttacart-playwright-framework/
├── docs/
│   ├── test-cases.md                 # Manual test cases (Given/When/Then)
│   └── test-run-screenshots/         # Screenshots used in this README
├── fixtures/
│   └── fixtures.ts                   # Custom fixtures: page objects handed to tests
├── pages/                            # Page Object classes
│   ├── BasePage.ts                   # Parent class: stores the Playwright page
│   ├── login.page.ts                 # Login screen
│   ├── inventory.page.ts             # Product list + cart badge
│   ├── VerifyCart.page.ts            # Cart screen
│   ├── CheckoutUpdate.page.ts        # Checkout: your information
│   ├── CheckoutOverview.page.ts      # Checkout: overview and totals
│   ├── CheckoutComplete.page.ts      # Order confirmation
│   └── BurgerMenuAndLogout.page.ts   # Side menu + logout
├── test-data/
│   ├── users.json                    # User names
│   └── checkout.json                 # Checkout details
├── tests/
│   ├── shopping.spec.ts              # E2E journey (TC01–TC07)
│   └── login.spec.ts                 # Negative login tests (TC08, TC09)
├── .env.example                      # Template for the local .env file
├── playwright.config.ts              # Settings: baseURL, retries, screenshots, video, trace
└── package.json
```

---

## How to run

**Prerequisites:** Node.js (LTS) installed.

```bash
# 1. Clone the repository
git clone https://github.com/jayukanna/ttacart-playwright-framework.git
cd ttacart-playwright-framework

# 2. Install dependencies
npm install

# 3. Install the Playwright browsers
npx playwright install

# 4. Create your .env file from the template, then add the TTACart password
cp .env.example .env

# 5. Run all tests
npx playwright test

# Run only the smoke tests
npx playwright test --grep "@smoke"

# Run only the regression tests
npx playwright test --grep "@regression"

# Run with the browser visible
npx playwright test --headed

# Open the HTML report after a run
npx playwright show-report
```

> **Windows PowerShell:** keep the quotes around the tag (`"@smoke"`). Without them, PowerShell treats `@smoke` as a variable.

When a test fails, the **screenshot**, **video** and (on the retry) **trace** are attached to the HTML report. To replay a failed test step by step, open the HTML report, click the test and open its **Trace**. You will see each action, the page at that moment and the network calls.

---

## Test report

### HTML report

![Playwright HTML report](docs/test-run-screenshots/html-report.png)

### Screenshots

Screenshots captured during a test run (stored in [`docs/test-run-screenshots/`](docs/test-run-screenshots/)).

**TTACart login screen**

![TTACart login screen](docs/test-run-screenshots/Login-Screen.png)

**TC08 – Locked-out user sees the error message**

![Locked-out user error: "Epic sadface: Sorry, this user has been locked out."](docs/test-run-screenshots/locked-out.png)

---

## Planned improvements

- [x] Automate TC08 – locked-out user (negative test)
- [x] Automate TC09 – wrong password (negative test)
- [x] Move the base URL into `playwright.config.ts` (`baseURL`)
- [x] `BasePage` parent class for all page objects
- [x] Move test data (users, checkout details) into JSON files
- [x] Keep the password in a `.env` file, out of Git
- [x] Tags (`@smoke`, `@regression`)
- [x] Custom fixtures for page objects
- [ ] Logged-in fixture (tests start already logged in)
- [ ] Add a visibility check for the Login button after logout (TC07)
- [ ] Run on Firefox and WebKit as well as Chromium
- [ ] Add a GitHub Actions workflow to run the tests on every push

---

## Author

**Jayanthi** – QA professional with 25+ years in IT, moving from manual testing into test automation with Playwright and TypeScript.
