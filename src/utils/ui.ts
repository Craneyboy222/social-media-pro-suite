import { logInfo } from './logger';

export function showLoadingSpinner(): void {
  logInfo('Showing loading spinner');
  // Implementation to show loading spinner
}

export function hideLoadingSpinner(): void {
  logInfo('Hiding loading spinner');
  // Implementation to hide loading spinner
}

export function showError(message: string): void {
  logInfo(`Showing error message: ${message}`);
  // Implementation to show error message
}

export function showSuccess(message: string): void {
  logInfo(`Showing success message: ${message}`);
  // Implementation to show success message
}