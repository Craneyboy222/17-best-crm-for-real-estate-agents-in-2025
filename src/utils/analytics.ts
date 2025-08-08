export function trackEvent(event: string, data: any) {
  console.log(`Event: ${event}`, data);
  // Here you would send the event to your analytics service
}

export function trackPageView(url: string) {
  console.log(`Page view: ${url}`);
  // Here you would send the page view to your analytics service
}