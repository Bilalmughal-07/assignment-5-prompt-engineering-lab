# Mission 1: Bad vs Professional Prompt (Password Strength)

This document shows how prompt engineering affects the output of an AI assistant when creating a password strength checker in JavaScript. We start with a vague, beginner-level prompt and gradually improve it to a professional, context-rich prompt.

---

## 1. The Bad Prompt
*Style: Short, vague, missing key requirements, realistic beginner prompt.*

```text
hey, can you make a javascript function that checks if a password is strong or not?
```

### AI Output #1
```javascript
function checkPassword(password) {
  // Check if password has a length of 8 or more
  if (password.length >= 8) {
    return true;
  } else {
    return false;
  }
}
```

---

## 2. The Better Prompt
*Style: Improved, adds basic rules, but still misses edge cases and output structures.*

```text
Write a javascript function called checkPasswordStrength that takes a password. It needs to check if it's longer than 8 chars, has at least one capital letter, one number, and one special character. Return a string like 'weak', 'medium', or 'strong'.
```

### AI Output #2
```javascript
function checkPasswordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*]/.test(password)) score++;

  if (score === 4) {
    return "strong";
  } else if (score >= 2) {
    return "medium";
  } else {
    return "weak";
  }
}
```

---

## 3. The Professional Prompt
*Style: Role-based, specific constraints, edge cases covered, clear output format, clean syntax.*

```text
I need a clean, reusable JavaScript function named `checkPasswordStrength(password)` to evaluate password complexity for a sign-up form.

The function should:
- Validate input: handle non-strings or empty inputs gracefully (e.g. return a default weak state without throwing exceptions).
- Evaluate against 5 criteria:
  1. Length >= 8 characters
  2. Contains at least one lowercase letter
  3. Contains at least one uppercase letter
  4. Contains at least one numeric digit
  5. Contains at least one special character (any standard non-alphanumeric symbol)
- Scoring Logic:
  - 0-2 criteria met: 'Weak'
  - 3-4 criteria met: 'Medium'
  - 5 criteria met: 'Strong'
- Output Format: Return an object with:
  - `score`: integer (0 to 5) indicating number of criteria met.
  - `label`: string ('Weak', 'Medium', 'Strong') representing strength.
  - `details`: object with boolean values for each of the 5 criteria.
- Coding Constraints: Write plain JavaScript (ES6+), avoid external libraries, keep it readable for beginners with meaningful comments. Do not include DOM manipulation.
```

### AI Output #3
```javascript
/**
 * Evaluates the strength of a given password.
 * @param {string} password - The password to evaluate.
 * @returns {object} The evaluation results.
 */
function checkPasswordStrength(password) {
  // Validate input
  if (typeof password !== 'string') {
    return {
      score: 0,
      label: 'Weak',
      details: {
        minLength: false,
        hasLowercase: false,
        hasUppercase: false,
        hasDigit: false,
        hasSpecial: false
      }
    };
  }

  const details = {
    minLength: password.length >= 8,
    hasLowercase: /[a-z]/.test(password),
    hasUppercase: /[A-Z]/.test(password),
    hasDigit: /[0-9]/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password) // This regex is basic
  };

  const score = Object.values(details).filter(Boolean).length;
  
  let label = 'Weak';
  if (score === 5) {
    label = 'Strong';
  } else if (score >= 3) {
    label = 'Medium';
  }

  return {
    score,
    label,
    details
  };
}
```

---

## 4. Prompt Comparison & AI Output Evaluation

| Prompt Version | Missing Details | How AI Responded | What AI Missed/Did Wrong |
| :--- | :--- | :--- | :--- |
| **Bad Prompt** | No scoring rules, no specific checks (numbers/symbols), no type checks, no output structure. | Provided a simple boolean check based *only* on length. | Completely ignored uppercase, numbers, and symbols. Would crash if passed `undefined` or `null`. |
| **Better Prompt** | Vague special character rules, no input validation, rigid return type (strings only). | Checked length, uppercase, numbers, and hardcoded symbols. Returned string. | The regex `/[!@#$%^&*]/` misses many valid special characters (like parentheses, punctuation, etc.). Fails if password is empty or not a string. |
| **Professional Prompt** | None. Specified the exact output structure, grading rubric, and type checks. | Returned a structured object with individual booleans and scores. Graded properly. | The special character regex `/[^A-Za-z0-9]/` will match spaces as special characters, which is a known bug. It also lacked a clean check for empty strings. |

---

## 5. AI Mistakes & Manual Improvements

When checking the code output by the AI for the **Professional Prompt**, I noticed a couple of issues that I had to fix manually:

1. **The Special Character Regex Bug**:
   The AI suggested `/[^A-Za-z0-9]/` to match special characters. However, this regex matches white spaces (like tabs or normal spaces) as special characters! This means `"password 1"` (which has a space) would be counted as having a special character.
   * **My Manual Fix**: I changed the regex to `/[^a-zA-Z0-9\s]/`. The `\s` ensures whitespace is ignored, so spaces are not falsely categorized as special characters.
2. **Handling Empty Strings**:
   If the input is an empty string `""`, it is technically a string, but the AI code would proceed to check regular expressions on it.
   * **My Manual Fix**: I added `password.length === 0` to the initial check so empty strings return the baseline weak state immediately.

---

## 6. Learning Summary

* **Adding constraints is key**: Vague prompts lead to basic, unsafe code (like the Bad Prompt check which just looks at length). By telling the AI exactly *what* rules to check and *how* to handle bad input types, the resulting code is much closer to production grade.
* **Review the Regex**: AIs love using generic regex patterns that look correct but fail basic edge cases (like whitespace or carriage returns). It is essential to double-check the regex logic.
* **Structuring Outputs**: Having the AI return a structured object instead of a plain string makes the function much more reusable in real front-end apps (e.g., to display checklist bullets to users as they type).
