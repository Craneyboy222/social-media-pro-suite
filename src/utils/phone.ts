/* Phone utilities */

// Validate phone number format
export function validatePhoneNumber(phone: string): boolean {
  const regex = /^\+?[1-9]\d{1,14}$/;
  return regex.test(phone);
}

// Format phone number to international standard
export function formatPhoneNumber(phone: string): string {
  if (!validatePhoneNumber(phone)) {
    throw new Error('Invalid phone number format');
  }
  return phone.replace(/[^\d+]/g, '');
}