# Mission 5: AI Code Review

This document contains a comprehensive code review of all four source files (`passwordStrength.js`, `validator.js`, `discountCalculator.js`, and `textAnalyzer.js`) from a Senior Software Engineer perspective. We detail which suggestions were accepted and applied, and which were rejected (with technical justifications).

---

## 1. Code Review Feedback

### Naming
* All files now use standard camelCase names (`checkPasswordStrength`, `validateForm`, `calculateDiscount`, `analyzeText`).
* Variable names in refactored files are descriptive (e.g. `charCount` instead of `x`, `longestWord` instead of `l`).

### Validation & Security
* Basic type guards (`typeof x !== 'string'`, `typeof data !== 'object'`) prevent crashes when inputs are null, undefined, or numbers.
* The password validator uses local check functions rather than trusting clients or leaving regex unchecked.

### Maintainability & Duplicate Code
* Coupon mapping in `discountCalculator.js` uses an inline `if/else` check which works, but adding new coupons requires editing the core code, violating the Open-Closed Principle.
* Regex patterns in `passwordStrength.js` are created inline on every function call, which wastes execution memory.

---

## 2. Review Recommendations & Action Decisions

| Component / File | Senior Recommendation | Status | Explanation & Action |
| :--- | :--- | :--- | :--- |
| **`passwordStrength.js`** | Move regular expressions out of the function into top-level constants (`REGEX_LOWERCASE`, etc.) to compile-cache them. | **ACCEPTED** | Applied in `passwordStrength.js` to avoid recreating regex instances on every evaluation. |
| **`discountCalculator.js`** | Replace hardcoded coupon check branches with a configuration map (`COUPON_MAP`) at the top of the file. | **ACCEPTED** | Applied in `discountCalculator.js` to allow easy extension of coupons without modifying calculation logic. |
| **`validator.js`** | Add a `normalizedData` section to the validator output that returns formatted values (e.g. phone number containing only digits). | **ACCEPTED** | Applied in `validator.js` to help downstream services save clean, structured data in the database. |
| **Project-wide** | Install third-party validator modules (like `yup` or `validator.js`) to replace custom regex code. | **REJECTED** | **Violates assignment constraints**: The project strictly requires plain JavaScript with no third-party dependencies to ensure beginner-friendliness and show prompt skills. |
| **`textAnalyzer.js`** | Refactor `analyzeText` to be asynchronous or use Node.js Web Workers for high-volume text analysis. | **REJECTED** | **Over-engineering**: The analyzer is built for standard text areas and simple fields. Adding asynchronous handlers would break existing synchronous integrations and add unnecessary complexity. |

---

## 3. Implementation of Accepted Improvements

Below are the file updates made in this branch:

### Improvement 1: Static Regex Cache (`src/passwordStrength.js`)
* **Before**:
  ```javascript
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  ```
* **After**:
  ```javascript
  const REGEX_LOWERCASE = /[a-z]/;
  const REGEX_UPPERCASE = /[A-Z]/;
  // ...
  const hasLowercase = REGEX_LOWERCASE.test(password);
  ```

### Improvement 2: Configuration Map for Coupons (`src/discountCalculator.js`)
* **Before**:
  ```javascript
  if (couponUpper === 'FLAT10') {
    finalPrice = finalPrice - 10;
  }
  ```
* **After**:
  ```javascript
  const COUPON_MAP = {
    'FLAT10': 10,
    'FLAT5': 5
  };
  // ...
  const discountAmount = COUPON_MAP[couponUpper];
  if (discountAmount !== undefined) {
    finalPrice -= discountAmount;
  }
  ```

### Improvement 3: Formatted Output Normalization (`src/validator.js`)
* **Before**:
  ```javascript
  return { isValid, errors };
  ```
* **After**:
  ```javascript
  return {
    isValid,
    errors,
    normalizedData: {
      name: name,
      email: email,
      phone: digitsOnly, // Normalized phone (digits only, e.g. "1234567890")
      password: password
    }
  };
  ```
