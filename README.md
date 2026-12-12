# TTACart – Playwright Test Automation Framework

End-to-end UI test automation for **TTACart**, a practice e-commerce app from The Testing Academy, built with **Playwright** and **TypeScript** using the **Page Object Model (POM)**.

**Application under test:** https://app.thetestingacademy.com/playwright/ttacart/

---

## What this project covers

Two automated tests:

1. **Login to checkout – end to end** – one complete purchase journey, from login to logout, with one `test.step` per test case (TC01–TC07).
2. **Locked out user – verify error message** – a negative login test (TC08).

| ID   | Test case                                  | Status        |
|------|--------------------------------------------|---------------|
| TC01 | Login with a valid user                    | ✅ Automated  |
| TC02 | Add TTA Fleece Jacket to cart              | ✅ Automated  |
| TC03 | Verify product details in cart             | ✅ Automated  |
| TC04 | Enter checkout information                 | ✅ Automated  |
| TC05 | Verify checkout overview and total amount  | ✅ Automated  |
| TC06 | Complete the order                         | ✅ Automated  |
| TC07 | Logout                                     | ✅ Automated  |
| TC08 | Login with a locked-out user (negative)    | ✅ Automated  |
| TC09 | Login with a  wrong password  (negative)   | ✅ Automated  |

Full test case details (Given / When / Then) are in [`docs/test-cases.md`](docs/test-cases.md).

---

## Tech stack

- **Playwright Test** – test runner, browser automation, assertions, HTML report
- **TypeScript**
- **Node.js / npm**
- Browser: **Chromium** (Desktop Chrome)

---

## Framework design – Page Object Model

Each screen of the app has its own class in `/pages`. A page class holds:

- **Locators** – how to find elements on that screen (defined once, in the constructor)
- **Actions** – what a user can do on that screen (methods such as `login()` or `enterCheckoutInformation()`)

The test in `/tests` only describes the user journey and the expected results. If a locator changes in the app, it is fixed in one page class instead of in every test.

**Configuration**

The application URL is set once as `baseURL` in `playwright.config.ts`. Page objects navigate with `page.goto('')`, so a change of environment means changing one line.

**Locator strategy**

1. `getByRole` for interactive elements (buttons, textboxes), the way a user sees them
2. `data-test` attributes for text and labels with no accessible role

---

## Project structure

```
ttacart-playwright-framework/
├── docs/
│   ├── test-cases.md                 # Manual test cases (Given/When/Then)
│   └── test-run-screenshots/         # Screenshots from a test run (used in this README)
├── pages/                            # Page Object classes
│   ├── login.page.ts                 # Login screen
│   ├── inventory.page.ts             # Product list + cart badge
│   ├── VerifyCart.page.ts            # Cart screen
│   ├── CheckoutUpdate.page.ts        # Checkout: your information
│   ├── CheckoutOverview.page.ts      # Checkout: overview and totals
│   ├── CheckoutComplete.page.ts      # Order confirmation
│   └── BurgerMenuAndLogout.page.ts   # Side menu + logout
├── tests/
│   └── ttacart_LogintoCheckout.spec.ts   # E2E journey (TC01–TC07) + locked-out user (TC08)
├── playwright.config.ts              # Settings, including the baseURL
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

# 4. Run the tests
npx playwright test

# Run with the browser visible
npx playwright test --headed

# Open the HTML report after a run
npx playwright show-report
```

Every run records a **screenshot**, a **video** and a **trace** for each test (`screenshot`, `video` and `trace` are set to `'on'`). All three are attached to the HTML report.

To replay a test step by step, open the HTML report, click a test and open its **Trace**. You will see each action, the page at that moment and the network calls.

---

## Test report

### Screenshots

Screenshots captured by Playwright during a test run (stored in [`docs/test-run-screenshots/`](docs/test-run-screenshots/)).

**TTACart login screen**

![TTACart login screen](docs/test-run-screenshots/Login-Screen.png)

**TC08 – Locked-out user sees the error message**

![Locked-out user error: "Epic sadface: Sorry, this user has been locked out."](docs/test-run-screenshots/locked-out.png)

---

## Planned improvements

- [x] Automate TC08 – locked-out user (negative test)
- [x] Move the base URL into `playwright.config.ts` (`baseURL`)
- [x] Record screenshots, video and trace for every test
- [ ] Add a visibility check for the Login button after logout (TC07)
- [ ] Move test data (users, checkout details) into a separate test-data file
- [ ] Run on Firefox and WebKit as well as Chromium
- [ ] Add a GitHub Actions workflow to run the tests on every push

---

## Author

**Jayanthi** – QA professional with 25+ years in IT, moving from manual testing into test automation with Playwright and TypeScript.
