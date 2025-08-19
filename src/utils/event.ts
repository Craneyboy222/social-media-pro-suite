import { logInfo } from './logger';

export function addEventListener(element: HTMLElement, event: string, handler: EventListener): void {
  element.addEventListener(event, handler);
  logInfo(`Event listener added for ${event}`);
}

export function removeEventListener(element: HTMLElement, event: string, handler: EventListener): void {
  element.removeEventListener(event, handler);
  logInfo(`Event listener removed for ${event}`);
}

export function triggerEvent(element: HTMLElement, event: string): void {
  const evt = new Event(event);
  element.dispatchEvent(evt);
  logInfo(`Event triggered: ${event}`);
}