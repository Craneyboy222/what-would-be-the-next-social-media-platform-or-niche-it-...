// production-ready for UI utility functions
// This would typically include utility functions for consistent styling, theme management, etc.

export function formatDate(date: Date): string {
  return date.toLocaleDateString();
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString();
}