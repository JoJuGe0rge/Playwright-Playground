# Sauce Demo Inventory-to-Order Checkout Test Plan

## Application Overview

Validate the Sauce Demo flow from its seeded, already-authenticated Inventory page through cart, shipping information, order overview, and confirmation. Each scenario starts from a fresh seed state with an empty cart. Use only Sauce Demo and non-sensitive placeholder shipping values; do not enter credentials.

## Test Scenarios

### 1. Inventory checkout and order confirmation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Complete checkout for two products and verify totals

**File:** `tests/checkout/two-product-order.spec.ts`

**Steps:**
  1. Starting from the seeded Inventory page with an empty cart, add Sauce Labs Backpack ($29.99) and Sauce Labs Bike Light ($9.99).
    - expect: The cart badge shows 2.
  2. Open the cart and review both products.
    - expect: The cart lists exactly the Backpack and Bike Light, each with quantity 1.
  3. Select Checkout. Enter First Name `Test`, Last Name `Customer`, and Zip/Postal Code `00000`; select Continue.
    - expect: Checkout advances to Checkout: Overview with both selected products.
    - expect: The item total is $39.98, tax is $3.20, and total is $43.18.
  4. Select Finish.
    - expect: The order confirmation page displays `Thank you for your order!`.

#### 1.2. Reject empty and incomplete shipping information

**File:** `tests/checkout/shipping-required-fields.spec.ts`

**Steps:**
  1. Starting from the seeded Inventory page, add one product and navigate through the cart to Checkout: Your Information.
    - expect: The shipping form has First Name, Last Name, and Zip/Postal Code fields.
  2. Leave all three fields blank and select Continue.
    - expect: Checkout stays on the information page and shows `First Name is required`.
  3. Enter First Name `Test`, leave Last Name and Zip/Postal Code blank, and select Continue.
    - expect: Checkout stays on the information page and reports the missing Last Name.
  4. Enter Last Name `Customer`, leave Zip/Postal Code blank, and select Continue.
    - expect: Checkout stays on the information page and shows `Postal Code is required`.
  5. Confirm the order overview was not reached during any invalid submission.
    - expect: No invalid or incomplete shipping submission advances checkout.

## Questions to confirm
  - Whether postal codes should be validated
  - Whether an empty cart should be able to check out.