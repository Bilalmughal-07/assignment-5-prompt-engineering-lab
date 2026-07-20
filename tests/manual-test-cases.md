# Manual Test Cases

This document logs manual verification test cases for the source files, testing standard inputs, expected outputs, actual outputs, and edge cases.

---

## 1. Password Strength Checker (`checkPasswordStrength`)

### Test Cases

| Case ID | Input Description | Input | Expected Output | Actual Output | Status | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-PS-01** | Strong Password | `"P@ssw0rd2026!"` | `{ score: 5, label: "Strong", details: { minLength: true, hasLowercase: true, hasUppercase: true, hasDigit: true, hasSpecialChar: true } }` | `{ score: 5, label: 'Strong', details: { minLength: true, hasLowercase: true, hasUppercase: true, hasDigit: true, hasSpecialChar: true } }` | `PASSED` | All criteria met. |
| **TC-PS-02** | Medium Password (No special char) | `"Pass1234"` | `{ score: 4, label: "Medium", details: { minLength: true, hasLowercase: true, hasUppercase: true, hasDigit: true, hasSpecialChar: false } }` | `{ score: 4, label: 'Medium', details: { minLength: true, hasLowercase: true, hasUppercase: true, hasDigit: true, hasSpecialChar: false } }` | `PASSED` | Meets 4 criteria. |
| **TC-PS-03** | Weak Password (Short) | `"abc"` | `{ score: 1, label: "Weak", details: { minLength: false, hasLowercase: true, hasUppercase: false, hasDigit: false, hasSpecialChar: false } }` | `{ score: 1, label: 'Weak', details: { minLength: false, hasLowercase: true, hasUppercase: false, hasDigit: false, hasSpecialChar: false } }` | `PASSED` | Only lowercase met. |
| **TC-PS-04** | Empty String Edge Case | `""` | `{ score: 0, label: "Weak", details: { minLength: false, hasLowercase: false, hasUppercase: false, hasDigit: false, hasSpecialChar: false } }` | `{ score: 0, label: 'Weak', details: { minLength: false, hasLowercase: false, hasUppercase: false, hasDigit: false, hasSpecialChar: false } }` | `PASSED` | Handled by input validation. |
| **TC-PS-05** | Non-string input (Number) | `12345678` | `{ score: 0, label: "Weak", details: { minLength: false, hasLowercase: false, hasUppercase: false, hasDigit: false, hasSpecialChar: false } }` | `{ score: 0, label: 'Weak', details: { minLength: false, hasLowercase: false, hasUppercase: false, hasDigit: false, hasSpecialChar: false } }` | `PASSED` | Handled by type check. |
| **TC-PS-06** | Whitespace Edge Case (No symbols) | `"Abcd 123"` | `{ score: 4, label: "Medium", details: { minLength: true, hasLowercase: true, hasUppercase: true, hasDigit: true, hasSpecialChar: false } }` | `{ score: 4, label: 'Medium', details: { minLength: true, hasLowercase: true, hasUppercase: true, hasDigit: true, hasSpecialChar: false } }` | `PASSED` | Verifies space is NOT counted as special char. |

---

## 2. Form Validator (`validateForm`)

### Test Cases

| Case ID | Input Description | Input | Expected Output | Actual Output | Status | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-V-01** | Valid Form Data | `{ name: "John Doe", email: "john@example.com", phone: "+1 555-123-4567", password: "P@ssw0rd2026!", confirmPassword: "P@ssw0rd2026!" }` | `{ isValid: true, errors: { name: "", email: "", phone: "", password: "", confirmPassword: "" }, normalizedData: { name: "John Doe", email: "john@example.com", phone: "+15551234567", password: "P@ssw0rd2026!" } }` | `{ isValid: true, errors: { name: "", email: "", phone: "", password: "", confirmPassword: "" }, normalizedData: { name: "John Doe", email: "john@example.com", phone: "+15551234567", password: "P@ssw0rd2026!" } }` | `PASSED` | All inputs are clean and valid. |
| **TC-V-02** | Invalid Name (too short & numeric) | `{ name: "J1", email: "john@example.com", phone: "+1 555-123-4567", password: "P@ssw0rd2026!", confirmPassword: "P@ssw0rd2026!" }` | `{ isValid: false, errors: { name: "Name must contain only letters and spaces.", email: "", phone: "", password: "", confirmPassword: "" }, normalizedData: null }` | `{ isValid: false, errors: { name: "Name must contain only letters and spaces.", email: "", phone: "", password: "", confirmPassword: "" }, normalizedData: null }` | `PASSED` | Regex catches numbers in name. |
| **TC-V-03** | Invalid Email & Phone Character | `{ name: "John Doe", email: "john_at_example.com", phone: "123-456-7890abc", password: "P@ssw0rd2026!", confirmPassword: "P@ssw0rd2026!" }` | `{ isValid: false, errors: { name: "", email: "Please enter a valid email address.", phone: "Phone number must contain between 10 and 15 digits (only numbers, spaces, hyphens, and + allowed).", password: "", confirmPassword: "" }, normalizedData: null }` | `{ isValid: false, errors: { name: "", email: 'Please enter a valid email address.', phone: 'Phone number must contain between 10 and 15 digits (only numbers, spaces, hyphens, and + allowed).', password: "", confirmPassword: "" }, normalizedData: null }` | `PASSED` | Catches invalid format in email and letters in phone. |
| **TC-V-04** | Weak Password & Mismatched Confirm | `{ name: "John Doe", email: "john@example.com", phone: "+1 555-123-4567", password: "weak", confirmPassword: "other" }` | `{ isValid: false, errors: { name: "", email: "", phone: "", password: "Password is too weak. It must be at least 8 characters long, and contain uppercase, lowercase, numbers, and symbols.", confirmPassword: "Passwords do not match." }, normalizedData: null }` | `{ isValid: false, errors: { name: "", email: "", phone: "", password: 'Password is too weak. It must be at least 8 characters long, and contain uppercase, lowercase, numbers, and symbols.', confirmPassword: 'Passwords do not match.' }, normalizedData: null }` | `PASSED` | Catches weak password and mismatch. |
| **TC-V-05** | Empty Form Data Object | `{}` | `{ isValid: false, errors: { name: "Name is required.", email: "Email is required.", phone: "Phone number is required.", password: "Password is required.", confirmPassword: "Confirm password is required." }, normalizedData: null }` | `{ isValid: false, errors: { name: 'Name is required.', email: 'Email is required.', phone: 'Phone number is required.', password: 'Password is required.', confirmPassword: 'Confirm password is required.' }, normalizedData: null }` | `PASSED` | All required fields trigger error. |
| **TC-V-06** | Null Form Input | `null` | `{ isValid: false, errors: { name: "Form data is missing or invalid.", email: "", phone: "", password: "", confirmPassword: "" }, normalizedData: null }` | `{ isValid: false, errors: { name: 'Form data is missing or invalid.', email: '', phone: '', password: '', confirmPassword: '' }, normalizedData: null }` | `PASSED` | Graceful crash prevention. |

---

## 3. Discount Calculator (`calculateDiscount`)

### Test Cases

| Case ID | Input Description | Input | Expected Output | Actual Output | Status | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-D-01** | Valid Price & Discount | `price: 100, discount: 20` | `80` | `80` | `PASSED` | Standard discount check. |
| **TC-D-02** | String Input Parsing | `price: "100", discount: "15"` | `85` | `85` | `PASSED` | Casts string values successfully. |
| **TC-D-03** | Float Precision Check | `price: 99.99, discount: 20` | `79.99` | `79.99` | `PASSED` | Corrects standard JS precision error. |
| **TC-D-04** | Valid Coupon Code | `price: 100, discount: 10, coupon: "FLAT10"` | `80` | `80` | `PASSED` | Applies coupon on top of discount. |
| **TC-D-05** | Flat Coupon below Zero | `price: 8, discount: 0, coupon: "FLAT10"` | `0` | `0` | `PASSED` | Caps final price at 0, no negative value. |
| **TC-D-06** | Non-String Coupon | `price: 100, discount: 10, coupon: true` | `90` | `90` | `PASSED` | Ignores non-string coupon, no crash. |
| **TC-D-07** | Invalid Price Input | `price: "abc", discount: 10` | `0` | `0` | `PASSED` | Returns 0 for invalid prices. |
| **TC-D-08** | Invalid Discount Bounds | `price: 100, discount: 120` | `100` | `100` | `PASSED` | Ignores discount if > 100 or < 0. |

---

## 4. Text Analyzer (`analyzeText`)

### Test Cases

| Case ID | Input Description | Input | Expected Output | Actual Output | Status | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-TA-01** | Standard Sentence | `"Hello world! This is a simple test. What is the longest word here?"` | `{ charCount: 66, wordCount: 13, sentenceCount: 3, longestWord: "longest" }` | `{ charCount: 66, wordCount: 13, sentenceCount: 3, longestWord: "longest" }` | `PASSED` | Basic functional test. |
| **TC-TA-02** | Newlines and Tabs | `"Line1\nLine2\tLine3"` | `{ charCount: 17, wordCount: 3, sentenceCount: 0, longestWord: "Line1" }` | `{ charCount: 17, wordCount: 3, sentenceCount: 0, longestWord: "Line1" }` | `PASSED` | Correctly counts words separated by space regex. |
| **TC-TA-03** | Empty String | `""` | `{ charCount: 0, wordCount: 0, sentenceCount: 0, longestWord: "" }` | `{ charCount: 0, wordCount: 0, sentenceCount: 0, longestWord: "" }` | `PASSED` | Empty string returns baseline. |
| **TC-TA-04** | Non-String input (Number) | `12345` | `{ charCount: 0, wordCount: 0, sentenceCount: 0, longestWord: "" }` | `{ charCount: 0, wordCount: 0, sentenceCount: 0, longestWord: "" }` | `PASSED` | Gracefully returns empty output. |
| **TC-TA-05** | Punctuation Stripping | `"Supercalifragilisticexpialidocious!"` | `{ charCount: 35, wordCount: 1, sentenceCount: 1, longestWord: "Supercalifragilisticexpialidocious" }` | `{ charCount: 35, wordCount: 1, sentenceCount: 1, longestWord: "Supercalifragilisticexpialidocious" }` | `PASSED` | Removes "!" from longest word. |



