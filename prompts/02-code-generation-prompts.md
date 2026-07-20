# Mission 2: Constraint-Based Form Validator (Code Generation)

This document outlines the prompt engineering process used to generate a form validator in plain JavaScript. We walk through the progression from a simple, vague prompt to a professional constraint-based prompt.

---

## 1. The Bad Prompt
*Style: Short, vague, no rules defined, missing structural specifications.*

```text
Write a validator in javascript for email, phone, name, password and confirm password.
```

### AI Output #1
```javascript
function validate(name, email, phone, password, confirmPassword) {
  if (name == "") return false;
  if (email == "") return false;
  if (phone == "") return false;
  if (password == "") return false;
  if (confirmPassword == "") return false;
  if (password !== confirmPassword) return false;
  return true;
}
```

---

## 2. The Better Prompt
*Style: Adds basic checks and requests error messages, but lacks input formats and edge-case requirements.*

```text
Write a JavaScript form validator function that takes an object with name, email, phone, password, and confirmPassword. Check if they are valid or empty. If invalid, return an object containing error messages for each field.
```

### AI Output #2
```javascript
function validateForm(data) {
  let errors = {};
  
  if (!data.name) {
    errors.name = "Name is required";
  }
  if (!data.email || !data.email.includes("@")) {
    errors.email = "Invalid email";
  }
  if (!data.phone || data.phone.length < 10) {
    errors.phone = "Invalid phone number";
  }
  if (!data.password || data.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }
  if (data.confirmPassword !== data.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors: errors
  };
}
```

---

## 3. The Professional Prompt
*Style: Role-based, specific rules defined, edge-cases covered, output structure specified, modular imports specified.*

```text
Act as an Expert JavaScript Engineer. Create a signup form validation function `validateForm(data)` in plain JavaScript (CommonJS module).

Inputs: An object `data` containing `name`, `email`, `phone`, `password`, and `confirmPassword`.

Validation Rules:
1. `name`: Required, letters and spaces only, minimum 2 characters.
2. `email`: Required, valid email format conforming to standard RFC 5322 regex.
3. `phone`: Required, matches standard formats (optional '+' prefix, digits, spaces, hyphens). Must contain between 10 and 15 digits total.
4. `password`: Required, must be strong. Import and reuse the `checkPasswordStrength` function from `./passwordStrength.js`. The password is valid if its strength label is 'Strong'.
5. `confirmPassword`: Required, must match `password` exactly.

Edge Cases / Requirements:
- Handle null, undefined, or non-object inputs gracefully by returning a failing status with a general error message.
- Handle missing or non-string object properties without throwing syntax or execution errors.
- Trim whitespace from string inputs where appropriate (name, email, phone).

Output Format: Return an object with:
- `isValid`: boolean
- `errors`: object containing keys `name`, `email`, `phone`, `password`, and `confirmPassword`. If a field is valid, its value should be an empty string `""`.
```

### AI Output #3
```javascript
const { checkPasswordStrength } = require('./passwordStrength.js');

function validateForm(data) {
  const result = {
    isValid: true,
    errors: { name: '', email: '', phone: '', password: '', confirmPassword: '' }
  };

  if (!data || typeof data !== 'object') {
    result.isValid = false;
    result.errors.name = 'Invalid data object';
    return result;
  }

  // Name check
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  if (!name) {
    result.errors.name = 'Name is required';
  } else if (name.length < 2) {
    result.errors.name = 'Name must be at least 2 characters';
  } else if (!/^[a-zA-Z\s]+$/.test(name)) {
    result.errors.name = 'Name must only contain letters and spaces';
  }

  // Email check
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    result.errors.email = 'Email is required';
  } else if (!emailRegex.test(email)) {
    result.errors.email = 'Email format is invalid';
  }

  // Phone check
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  if (!phone) {
    result.errors.phone = 'Phone number is required';
  } else {
    // Basic digit count
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      result.errors.phone = 'Phone must be between 10 and 15 digits';
    }
  }

  // Password check
  const password = typeof data.password === 'string' ? data.password : '';
  if (!password) {
    result.errors.password = 'Password is required';
  } else {
    const strength = checkPasswordStrength(password);
    if (strength.label !== 'Strong') {
      result.errors.password = 'Password must be strong';
    }
  }

  // Confirm password check
  const confirmPassword = typeof data.confirmPassword === 'string' ? data.confirmPassword : '';
  if (!confirmPassword) {
    result.errors.confirmPassword = 'Confirm password is required';
  } else if (confirmPassword !== password) {
    result.errors.confirmPassword = 'Passwords do not match';
  }

  result.isValid = Object.values(result.errors).every(err => err === '');
  return result;
}

module.exports = { validateForm };
```

---

## 4. Prompt Comparison & AI Output Evaluation

| Prompt Version | Missing Details | How AI Responded | What AI Missed/Did Wrong |
| :--- | :--- | :--- | :--- |
| **Bad Prompt** | Ignored validation rules, structure of inputs/outputs, type checking, and error logging. | Created a function with 5 positional arguments and returned a boolean check. | Any empty string triggers a general false value, giving the user no feedback on which field failed. No format check for email or phone. |
| **Better Prompt** | Missed regex patterns, exact rules for password strength, trim instructions, and edge cases. | Checked properties of an object, returning a dynamic object with error keys. | Did not handle non-object inputs, did not handle missing string values, and used weak checks (e.g., `.includes('@')` for email). |
| **Professional Prompt** | None. Specified regex rules, modules to import, edge cases, and strict formatting. | Wrote a clean function using a modular import for password check and validating types. | The phone number validator was slightly naive; it stripped non-digits to count them, but didn't verify if the original string had illegal characters (like letters). |

---

## 5. AI Mistakes & Manual Improvements

During review of the generated validator code, I identified and corrected the following logic gaps:

1. **Naïve Phone Number Validation**:
   The AI counted digits by using `replace(/\D/g, '')`, which is useful but fails to check if the input contains illegal alphabetical characters. Under the AI's code, `"+1-800-CALL-NOW"` would strip to `"1800"` (too short), but `"+1-800-444-FREE"` might strip to `1800444` (and if digits were 10, it would accept the text). It also accepted strings like `"1234567890abc"`.
   * **My Manual Fix**: I added a regular expression `phoneStructureRegex = /^\+?[0-9\s-]+$/` to ensure that only valid characters (numbers, spaces, dashes, and optional '+' prefix) are permitted in the phone string.
2. **Detailed User-Friendly Error Messages**:
   The AI suggested generic error messages like `"Password must be strong"` or `"Phone must be between 10 and 15 digits"`.
   * **My Manual Fix**: I refined the messages to state the constraints clearly (e.g., explaining exactly what characters are allowed in the phone number and what criteria a password needs to meet).

---

## 6. Learning Summary

* **Modular Prompting**: Explicitly prompting the AI to import another file (`./passwordStrength.js`) maintains a "single source of truth" for rules, preventing duplicate code.
* **Format vs. Counting**: Validating strings (like phone numbers) requires checking BOTH the character set (regex) and the numeric constraints (digit counts). Relying solely on digit stripping is a common AI shortcut that creates input validation vulnerabilities.
* **Defensive Parameter Checks**: Always handle the possibility that the parameter passed to the validator is `null`, `undefined`, or a number, especially when coding for dynamic runtimes.
