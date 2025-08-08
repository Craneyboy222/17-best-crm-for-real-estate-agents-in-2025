export function removeDuplicates<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

export function flattenArray(arr: any[]): any[] {
  return arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flattenArray(val) : val), []);
}