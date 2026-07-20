/**
 * Evaluates the strength of a given password based on standard security criteria.
 * 
 * Criteria:
 * 1. Minimum length of 8 characters
 * 2. Contains at least one lowercase letter
 * 3. Contains at least one uppercase letter
 * 4. Contains at least one numeric digit
 * 5. Contains at least one special character (excluding whitespace)
 */

// Compile-cached regular expression patterns (Senior Engineer Recommendation)
const REGEX_LOWERCASE = /[a-z]/;
const REGEX_UPPERCASE = /[A-Z]/;
const REGEX_DIGIT = /[0-9]/;
const REGEX_SPECIAL = /[^a-zA-Z0-9\s]/;

/**
 * @param {any} password - The password string to evaluate.
 * @returns {Object} An object containing the score, label, and detailed criteria breakdown.
 */
function checkPasswordStrength(password) {
  // Input validation: handle non-string or empty inputs gracefully
  if (typeof password !== 'string' || password.length === 0) {
    return {
      score: 0,
      label: 'Weak',
      details: {
        minLength: false,
        hasLowercase: false,
        hasUppercase: false,
        hasDigit: false,
        hasSpecialChar: false
      }
    };
  }

  // Evaluate criteria using module-level constants
  const minLength = password.length >= 8;
  const hasLowercase = REGEX_LOWERCASE.test(password);
  const hasUppercase = REGEX_UPPERCASE.test(password);
  const hasDigit = REGEX_DIGIT.test(password);
  const hasSpecialChar = REGEX_SPECIAL.test(password);

  // Calculate score (count how many criteria are true)
  const criteriaList = [minLength, hasLowercase, hasUppercase, hasDigit, hasSpecialChar];
  const score = criteriaList.filter(Boolean).length;

  // Map score to a human-readable strength label
  let label = 'Weak';
  if (score === 5) {
    label = 'Strong';
  } else if (score >= 3) {
    label = 'Medium';
  }

  return {
    score,
    label,
    details: {
      minLength,
      hasLowercase,
      hasUppercase,
      hasDigit,
      hasSpecialChar
    }
  };
}

// Export the function for testing purposes
module.exports = { checkPasswordStrength };
