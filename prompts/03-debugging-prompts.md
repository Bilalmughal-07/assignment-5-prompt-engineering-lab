# Mission 3: Debugging Discount Calculator

This document details the debugging process for the discount calculator. It lists the original buggy code, the debugging prompt provided to the AI, the AI's analysis, the AI's mistakes during fix suggestions, and the final corrected implementation.

---

## 1. The Original Buggy Code

The original implementation contained several issues:
1. It did not validate or convert types for `price` and `discount`, which could lead to NaN or string concat bugs.
2. It returned raw floats showing precision errors (like `79.99199999999999` instead of `79.99`).
3. Flat-rate coupons could reduce the final price below zero (yielding negative prices like `-2`).
4. If a non-string value (like `true` or an object) was passed to the coupon parameter, the code crashed attempting to call `.toUpperCase()`.

```javascript
function calculateDiscount(price, discount, coupon) {
  let discountAmount = price * (discount / 100);
  let finalPrice = price - discountAmount;

  if (coupon) {
    if (coupon.toUpperCase() === 'FLAT10') {
      finalPrice = finalPrice - 10;
    } else if (coupon.toUpperCase() === 'FLAT5') {
      finalPrice = finalPrice - 5;
    }
  }

  return finalPrice;
}
```

---

## 2. The Debugging Prompt

*Style: Input, expected output, actual output, minimal fix request, written like a real intern.*

```text
Hey, my JavaScript discount calculator function is failing and crashing on several inputs.

Here is the code:
function calculateDiscount(price, discount, coupon) {
  let discountAmount = price * (discount / 100);
  let finalPrice = price - discountAmount;

  if (coupon) {
    if (coupon.toUpperCase() === 'FLAT10') {
      finalPrice = finalPrice - 10;
    } else if (coupon.toUpperCase() === 'FLAT5') {
      finalPrice = finalPrice - 5;
    }
  }

  return finalPrice;
}

Here are the test scenarios that failed:
Scenario A:
Input: price = 99.99, discount = 20, coupon = undefined
Actual Output: 79.99199999999999
Expected Output: 79.99 (number)

Scenario B:
Input: price = 8, discount = 0, coupon = "FLAT10"
Actual Output: -2
Expected Output: 0.00 (Price should never be less than 0)

Scenario C:
Input: price = 100, discount = 10, coupon = true
Actual Output: Crashes with error "coupon.toUpperCase is not a function"
Expected Output: 90.00 (coupon should only be processed if it's a valid string)

Please analyze these bugs and write a clean, robust version of the code that resolves all these issues. Also, validate that the original price and discount are valid positive numbers (if they are string numbers, cast them first, or return 0 if they are invalid).
```

---

## 3. AI Analysis & Fix Proposal

### AI Analysis of Bugs:
1. **Precision Bug (Scenario A)**: JavaScript numbers are represented as double-precision floats. Math operations like multiplication and subtraction on floats lead to tiny precision issues. This is solved by using `.toFixed(2)` and parsing it back to a number.
2. **Negative Price Bug (Scenario B)**: If the discount amount or coupon subtraction exceeds the final price, the balance goes negative. We need a simple guard clause: `if (finalPrice < 0) finalPrice = 0`.
3. **Crash on Coupon (Scenario C)**: The condition `if (coupon)` checks truthiness, meaning booleans or numbers trigger it. However, calling `coupon.toUpperCase()` fails if the parameter is not a string. We must verify `typeof coupon === 'string'` first.

---

## 4. AI Mistake & Manual Fix

While the AI successfully identified the primary root causes, it made a subtle logic error in its code implementation:

* **The AI's Mistake**:
  The AI wrote the input validation parsing like this:
  ```javascript
  const parsedPrice = Number(price);
  const parsedDiscount = Number(discount);
  if (isNaN(parsedPrice) || parsedPrice < 0 || isNaN(parsedDiscount) || parsedDiscount < 0) {
    return 0;
  }
  ```
  This is a mistake because if a user passes a *valid* price (e.g. `100`), but an *invalid* or empty discount (e.g. `undefined`), the function returns `0` total. But logically, if the discount is invalid, it should just ignore the discount and return the base price (or vice versa), rather than resetting the entire transaction price to $0!
  * **My Manual Fix**: I separated the validation check for `price` and `discount`. If `price` is invalid, we return `0`. If the `discount` is invalid or out of bounds (not between 0 and 100), we log it as a zero/null discount and proceed to calculate using just the original price (with coupon code checks still active).
  * Additionally, I made sure inputs that are string numbers get cast using `parseFloat` for robustness.

---

## 5. Final Corrected Code

The clean, tested implementation of the calculator is saved in `src/discountCalculator.js`. It includes proper casting, float precision rounding to 2 decimals, negative value prevention, and safe coupon check guards.
