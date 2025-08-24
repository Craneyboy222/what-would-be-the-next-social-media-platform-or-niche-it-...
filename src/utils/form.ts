// production-ready for form utility functions
// This would typically include utilities for form validation, data transformation, etc.

export function validateEmail(email: string): boolean {
  const re = /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$/;
  return re.test(email);
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}