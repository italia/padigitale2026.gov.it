import { useEffect } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((el) => el.getClientRects().length > 0);
}

/**
 * Keeps keyboard focus inside the element with the given id while `active`.
 *
 * Meant for design-react-kit's navbar `Collapse`, which already makes `<main>`
 * inert, closes on Escape and restores focus to the toggler on close. It does
 * not cycle Tab inside the panel and focuses the panel container itself, so
 * this hook adds the Tab cycle and moves the initial focus to the first
 * interactive element.
 */
export function useFocusTrap(containerId: string, active: boolean): void {
  useEffect(() => {
    if (!active) return;
    const container = document.getElementById(containerId);
    if (!container) return;

    // design-react-kit focuses the panel asynchronously (after two animation
    // frames): redirect that first focus to the first focusable element. Only
    // once per activation, so that clicking an empty area of the panel later
    // does not jump to the close button.
    let initialFocusHandled = false;
    const handleFocusIn = (event: FocusEvent) => {
      if (initialFocusHandled || event.target !== container) return;
      initialFocusHandled = true;
      getFocusableElements(container)[0]?.focus();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const focusable = getFocusableElements(container);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      const outside =
        current === container || !(current && container.contains(current));

      if (event.shiftKey) {
        if (outside || current === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (outside || current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    container.addEventListener("focusin", handleFocusIn);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      container.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [containerId, active]);
}
