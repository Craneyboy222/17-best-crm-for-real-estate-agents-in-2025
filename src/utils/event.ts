export function addEventListener(element: HTMLElement, event: string, handler: EventListener) {
  element.addEventListener(event, handler);
}

export function removeEventListener(element: HTMLElement, event: string, handler: EventListener) {
  element.removeEventListener(event, handler);
}