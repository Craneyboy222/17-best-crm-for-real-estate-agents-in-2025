import phoneLib from 'libphonenumber-js';

export function formatPhoneNumber(phone: string, country: string): string {
  const parsedNumber = phoneLib.parsePhoneNumber(phone, country);
  return parsedNumber.formatInternational();
}

export function isValidPhoneNumber(phone: string, country: string): boolean {
  return phoneLib.isValidNumber(phone, country);
}