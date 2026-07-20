/**
 * Evaluates the strength of a given password based on standard security criteria.
 * 
 * Criteria:
 * 1. Minimum length of 8 characters
 * 2. Contains at least one lowercase letter
 * 3. Contains at least one uppercase letter
 * 4. Contains at least one numeric digit
 * 5. Contains at least one special character (e.g., !@#$%^&* etc.)
 * 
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

  // 1. Length check (>= 8 characters)
  const minLength = password.length >= 8;

  // 2. Lowercase check (at least one lowercase letter)
  const hasLowercase = /[a-z]/.test(password);

  // 3. Uppercase check (at least one uppercase letter)
  const hasUppercase = /[A-Z]/.test(password);

  // 4. Numeric check (at least one digit)
  const hasDigit = /[0-9]/.test(password);

  // 5. Special character check (at least one symbol)
  // We check for characters that are not letters, digits, or spaces.
  // This is a robust approach that catches all standard symbols without missing edge cases.
  const hasSpecialChar = /[^a-zA-Z0-9\s]/.test(password);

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

// Export the function for testing purposes (CommonJS format)
module.exports = { checkPasswordStrength };
