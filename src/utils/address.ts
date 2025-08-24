/* Address utilities */

import fetch from 'node-fetch';

export async function validateAddress(address: string): Promise<boolean> {
  const response = await fetch(`https://api.addressvalidation.io/?address=${encodeURIComponent(address)}`);
  const data = await response.json();
  return data.isValid;
}

export function formatAddress(address: { street: string; city: string; state: string; zip: string }): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}
