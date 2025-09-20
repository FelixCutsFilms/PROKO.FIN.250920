// Simple analytics wrapper - can be extended with any analytics service
export function logEvent(eventName: string, eventParams?: Record<string, any>) {
  console.log('Analytics Event:', eventName, eventParams);
}

export function initializeAnalytics() {
  return Promise.resolve();
}