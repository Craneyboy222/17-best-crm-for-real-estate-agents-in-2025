export function formatAddress(street: string, city: string, state: string, zip: string): string {
  return `${street}, ${city}, ${state} ${zip}`;
}

export function parseAddress(fullAddress: string): { street: string, city: string, state: string, zip: string } {
  const parts = fullAddress.split(', ');
  const [street, city, stateZip] = parts;
  const [state, zip] = stateZip.split(' ');
  return { street, city, state, zip };
}