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
