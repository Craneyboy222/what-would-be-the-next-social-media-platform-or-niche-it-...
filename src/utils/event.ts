// production-ready for event utility functions
// This would typically include utilities for event handling, logging, etc.

export function logEvent(eventName: string, payload: object): void {
  console.log(`Event: ${eventName}`, payload);
}

export function handleError(error: Error): void {
  console.error('Error occurred:', error);
}