/* Phone utilities */

import phone from 'phone';

export function formatPhoneNumber(number: string, country: string = 'USA'): string {
  const { phoneNumber } = phone(number, { country });
  return phoneNumber;
}

export function isValidPhoneNumber(number: string, country: string = 'USA'): boolean {
  const { isValid } = phone(number, { country });
  return isValid;
}
