export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function handleError(error: unknown): void {
  console.error('An error occurred:', error);
  // Implement further error handling logic here
}
