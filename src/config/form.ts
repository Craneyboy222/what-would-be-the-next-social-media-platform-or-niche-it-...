/* Form configuration */

export const FORM_CONFIG = {
  validation: {
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    passwordMinLength: 8,
    passwordMaxLength: 64
  },
  errorMessages: {
    requiredField: 'This field is required.',
    invalidEmail: 'Invalid email address.',
    passwordTooShort: 'Password must be at least 8 characters long.'
  }
};