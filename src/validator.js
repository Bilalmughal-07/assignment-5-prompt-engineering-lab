const { checkPasswordStrength } = require('./passwordStrength.js');

/**
 * Validates signup form data.
 * 
 * Rules:
 * - name: Required, only letters and spaces, min 2 characters.
 * - email: Required, valid email format.
 * - phone: Required, 10-15 digits (excluding spaces, hyphens, and optional '+' prefix).
 * - password: Required, must be 'Strong' (meets all 5 criteria).
 * - confirmPassword: Required, must match password.
 * 
 * @param {Object} data - The form data object.
 * @returns {Object} Validation result containing `isValid`, `errors`, and `normalizedData`.
 */
function validateForm(data) {
  const result = {
    isValid: true,
    errors: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    },
    normalizedData: null
  };

  // Handle null, undefined, or non-object input gracefully
  if (!data || typeof data !== 'object') {
    result.isValid = false;
    result.errors.name = 'Form data is missing or invalid.';
    return result;
  }

  // 1. Name Validation
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  if (!name) {
    result.errors.name = 'Name is required.';
  } else if (name.length < 2) {
    result.errors.name = 'Name must be at least 2 characters long.';
  } else if (!/^[a-zA-Z\s]+$/.test(name)) {
    result.errors.name = 'Name must contain only letters and spaces.';
  }

  // 2. Email Validation
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  if (!email) {
    result.errors.email = 'Email is required.';
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      result.errors.email = 'Please enter a valid email address.';
    }
  }

  // 3. Phone Validation
  const rawPhone = typeof data.phone === 'string' ? data.phone.trim() : '';
  let digitsOnly = '';
  if (!rawPhone) {
    result.errors.phone = 'Phone number is required.';
  } else {
    // Strip optional '+' prefix, spaces, and hyphens to count digits
    digitsOnly = rawPhone.startsWith('+') ? rawPhone.substring(1) : rawPhone;
    digitsOnly = digitsOnly.replace(/[\s-]/g, '');

    const phoneStructureRegex = /^\+?[0-9\s-]+$/;
    if (!phoneStructureRegex.test(rawPhone) || digitsOnly.length < 10 || digitsOnly.length > 15 || !/^[0-9]+$/.test(digitsOnly)) {
      result.errors.phone = 'Phone number must contain between 10 and 15 digits (only numbers, spaces, hyphens, and + allowed).';
    }
  }

  // 4. Password Validation (Reuses password strength criteria)
  const password = typeof data.password === 'string' ? data.password : '';
  if (!password) {
    result.errors.password = 'Password is required.';
  } else {
    const strengthResult = checkPasswordStrength(password);
    if (strengthResult.label !== 'Strong') {
      result.errors.password = 'Password is too weak. It must be at least 8 characters long, and contain uppercase, lowercase, numbers, and symbols.';
    }
  }

  // 5. Confirm Password Validation
  const confirmPassword = typeof data.confirmPassword === 'string' ? data.confirmPassword : '';
  if (!confirmPassword) {
    result.errors.confirmPassword = 'Confirm password is required.';
  } else if (confirmPassword !== password) {
    result.errors.confirmPassword = 'Passwords do not match.';
  }

  // Check if any errors exist
  result.isValid = Object.values(result.errors).every(errorMsg => errorMsg === '');

  // Populate normalizedData only if the entire form validation is successful
  if (result.isValid) {
    result.normalizedData = {
      name: name,
      email: email.toLowerCase(),
      phone: (rawPhone.startsWith('+') ? '+' : '') + digitsOnly,
      password: password
    };
  }

  return result;
}

module.exports = { validateForm };
