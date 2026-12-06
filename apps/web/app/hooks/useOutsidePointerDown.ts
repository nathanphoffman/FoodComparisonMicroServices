import { type RefObject, useEffect } from "react";

/** Calls `onOutside` when the pointer goes down anywhere outside `ref`'s element, while `active` is true. */
export function useOutsidePointerDown(ref: RefObject<HTMLElement | null>, active: boolean, onOutside: () => void) {
  // Listens only while active, and removes the listener when it stops or the component goes away.
  useEffect(() => {
    if (!active) return;

    function onPointerDown(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) onOutside();
    }

    document.addEventListener("pointerdown", onPointerDown);

    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [ref, active, onOutside]);
}
