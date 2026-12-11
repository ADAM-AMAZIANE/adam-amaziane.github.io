export const MATRIX_EVENT = "adam:matrix";
export const TOAST_EVENT = "adam:toast";

export function triggerMatrix() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(MATRIX_EVENT));
  }
}

export function triggerToast(message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
  }
}
