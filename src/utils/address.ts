/* Address utilities */

// Validate address components
export function validateAddress(address: { street: string, city: string, postalCode: string, country: string }): boolean {
  return Boolean(address.street && address.city && address.postalCode && address.country);
}

// Format address to a single line
export function formatAddress(address: { street: string, city: string, postalCode: string, country: string }): string {
  if (!validateAddress(address)) {
    throw new Error('Invalid address components');
  }
  return `${address.street}, ${address.city}, ${address.postalCode}, ${address.country}`;
}