// Pure validation helpers for the onboarding forms (E4 to E12). No server calls here.

// Error messages, exactly as written in the story
export const messages = {
  required: 'This field is required',
  passwordRules: 'Your password does not meet all the rules',
  passwordsDoNotMatch: 'Passwords do not match',
  acceptTerms: 'You must accept the Terms and Conditions and the Privacy Policy to continue',
  phone: 'Enter a valid mobile phone, for example 612 345 678',
  postalCode: 'The postal code must have 5 digits',
  email: 'Enter a valid email, for example club@example.com',
  logoSize: 'The logo must be 2 MB or smaller',
  logoType: 'The logo must be a PNG or JPG image',
};

// Password rules shown on S3, each with whether it is met
export function passwordRules(password = '') {
  return [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'At least one capital letter', met: /[A-Z]/.test(password) },
    { label: 'At least one number', met: /[0-9]/.test(password) },
  ];
}

// True when a value is empty or only spaces
export function isEmpty(value) {
  return !value || value.trim() === '';
}

// Spanish mobile: 9 digits starting with 6 or 7, spaces allowed ("612 345 678")
export function isValidPhone(phone) {
  return /^[67]\d{8}$/.test(phone.replace(/\s/g, ''));
}

// Postal code: exactly 5 digits
export function isValidPostalCode(code) {
  return /^\d{5}$/.test(code.trim());
}

// Email: something@something.something
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// Logo file check: anything not PNG or JPG gives E12, more than 2 MB gives E11.
// The type is checked first: a video is usually over 2 MB, and it must still give E12.
const MAX_LOGO_BYTES = 2 * 1024 * 1024;
export function checkLogo({ fileSize, mimeType }) {
  if (mimeType !== 'image/png' && mimeType !== 'image/jpeg') return messages.logoType;
  if (fileSize > MAX_LOGO_BYTES) return messages.logoSize;
  return null;
}

// Hides the email name except its first letter: marta@example.com -> m****@example.com
export function maskEmail(email) {
  const [name, domain] = email.split('@');
  return `${name.charAt(0)}****@${domain}`;
}

// Story 02: error messages of the user form (E1 to E5, E13), exactly as written in the story
export const userMessages = {
  required: 'This field is required',
  email: 'Enter a valid email, for example name@example.com',
  phone: 'Enter a valid mobile phone, for example 612 345 678',
  discipline: 'Choose a discipline for athletes and coaches',
  emailUsed: 'This email is already used by another user',
  postalCode: 'The postal code must have 5 digits',
};

// Story 02: roles that need a discipline
export function needsDiscipline(role) {
  return role === 'Athlete' || role === 'Coach';
}

// Story 02: checks the user form (S3, S5). Returns { field: message } with the keys in field order,
// so the first key is the first field with an error. Mobile phone is optional.
export function validateUser(values) {
  const errors = {};
  const required = (field) => {
    if (isEmpty(values[field])) errors[field] = userMessages.required;
  };

  required('firstName');
  required('lastName');
  if (isEmpty(values.email)) errors.email = userMessages.required;
  else if (!isValidEmail(values.email)) errors.email = userMessages.email;
  if (!isEmpty(values.phone) && !isValidPhone(values.phone)) errors.phone = userMessages.phone;
  required('address');
  required('city');
  if (isEmpty(values.postalCode)) errors.postalCode = userMessages.required;
  else if (!isValidPostalCode(values.postalCode)) errors.postalCode = userMessages.postalCode;
  required('role');
  if (needsDiscipline(values.role) && isEmpty(values.discipline)) {
    errors.discipline = userMessages.discipline;
  }
  return errors;
}
