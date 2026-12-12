# TTACart – Test Cases

**Application under test:** TTACart (The Testing Academy practice e-commerce app)
**Base URL:** `https://app.thetestingacademy.com/playwright/ttacart/`

| ID | Title | Type |
|----|-------|------|
| TC01 | Login with a valid user | Positive |
| TC02 | Add TTA Fleece Jacket to cart | Positive |
| TC03 | Verify product details in cart | Positive |
| TC04 | Enter checkout information | Positive |
| TC05 | Verify checkout overview and total amount | Positive |
| TC06 | Complete the order | Positive |
| TC07 | Logout | Positive |
| TC08 | Login with a locked-out user | Negative |

> **Note:** TC02–TC07 together form one end-to-end purchase journey. In automation they are run as a single test with one step per test case, because each Playwright test starts in a fresh browser.

---

## TC01 – Login with a valid user

**Given** the user is on the TTACart login page (`https://app.thetestingacademy.com/playwright/ttacart/`)
**When** the user enters:
- Username: `standard_user`
- Password: `tta_secret`

**And** clicks the **Login** button
**Then** the user is logged in and redirected to `https://app.thetestingacademy.com/playwright/ttacart/inventory`

---

## TC02 – Add TTA Fleece Jacket to cart

**Given** the user is logged in, is on the Inventory page, and the cart is empty
**When** the user clicks **Add to Cart** for the product **TTA Fleece Jacket**
**Then** the cart icon displays a count of **1**

---

## TC03 – Verify product details in cart

**Given** TTA Fleece Jacket has been added to the cart and the cart icon displays 1
**When** the user clicks the **Cart** icon
**Then**
- the user is redirected to `https://app.thetestingacademy.com/playwright/ttacart/cart`
- the cart displays **TTA Fleece Jacket**
- the product name is displayed as:
  "TTA Fleece Jacket"

---

## TC04 – Enter checkout information

**Given** the user is on the Cart page with TTA Fleece Jacket in the cart
**When** the user clicks the **Checkout** button
**Then** the user is redirected to `https://app.thetestingacademy.com/playwright/ttacart/checkout-step-one`
**When** the user enters:
- First Name: `Leela`
- Last Name: `Thomas`
- Postal Code: `600096`

**And** clicks **Continue**
**Then** the user is redirected to the Checkout Overview page `https://app.thetestingacademy.com/playwright/ttacart/checkout-step-two`

---

## TC05 – Verify checkout overview and total amount

**Given** the user has entered checkout information and is on the Checkout Overview page
**When** the user views the order summary
**Then**
- the item total is **$49.99** 
- the tax amount is $4.00
- the **Total** is **$53.99**

---

## TC06 – Complete the order

**Given** the user is on the Checkout Overview page and the Total is $53.99
**When** the user clicks the **Finish** button
**Then**
- the user is redirected to `https://app.thetestingacademy.com/playwright/ttacart/checkout-complete`
- the message **"Thank you for your order!"** is displayed

---

## TC07 – Logout

**Given** the user is on the Checkout Complete page
**When** the user clicks the hamburger menu and selects **Logout**
**Then**
- the user is redirected to `https://app.thetestingacademy.com/playwright/ttacart/`
- the **Login** button is visible

---

## TC08 – Login with a locked-out user

**Given** the user is on the TTACart login page (`https://app.thetestingacademy.com/playwright/ttacart/`)
**When** the user enters:
- Username: `locked_out_user`
- Password: `tta_secret`

**And** clicks the **Login** button
**Then**
- the user remains on the login page
- the error message **"Epic sadface: Sorry, this user has been locked out."** is displayed
--

## TC09 – Login with a wrong password

**Given** the user is on the TTACart login page (`https://app.thetestingacademy.com/playwright/ttacart/`)
**When** the user enters:
- Username: `standard_user`
- Password: `WrongPassword123*`

**And** clicks the **Login** button
**Then**
- the user remains on the login page
- the error message **"Epic sadface: Username and password do not match any user in this service"** is displayed