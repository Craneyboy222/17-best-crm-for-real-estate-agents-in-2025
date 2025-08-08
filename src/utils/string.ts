export function capitalizeFirstLetter(string: string): string {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function kebabCaseToCamelCase(string: string): string {
  return string.replace(/-./g, x => x[1].toUpperCase());
}