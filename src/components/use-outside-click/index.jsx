import { useEffect } from "react"; 
// 🎤 Import useEffect to run side-effects after render.
// 🍼 We need React's helper to watch clicks after page shows.

export default function useOutsideClick(ref, handler) {
// 🎤 Custom hook takes two arguments: 
//     1. ref = the DOM element to protect (inside area) 
//     2. handler = callback to run when clicking outside.
// 🍼 This is our guard 🛡️. If user clicks outside, do something.

  useEffect(() => {
    function listener(event) {
      // 🎤 Check: if ref is not set OR the clicked element is inside the ref → do nothing.
      // 🍼 If no box, or you clicked inside the box 📦, ignore.
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }

      // 🎤 Otherwise, it's an outside click → run handler.
      // 🍼 If click is outside 🚪, then close it.
      handler(event);
    }

    // 🎤 Attach event listeners for both mouse and touch.
    // 🍼 Watch clicks 🖱️ and finger taps 👆.
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    // 🎤 Cleanup: remove listeners on unmount or when deps change.
    // 🍼 Don’t leave trash 🗑️ — clean up when done.
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [handler, ref]);
}


// 🎯 Final Core Logic Summary
// 🍼 Baby summary

// Start hidden ❌, only button is shown.

// Click button → show box 📦.

// Click inside box → nothing happens.

// Click outside box 🚪 → box closes and button comes back.

// 🎤 Professional summary

// useOutsideClick encapsulates event binding logic (mousedown, touchstart) with cleanup, offering a reusable abstraction for dismissible overlays (e.g., dropdowns, modals).

// UseOnclickOutsideTest demonstrates the pattern of combining useRef to reference a DOM node with useOutsideClick to manage conditional visibility via useState.

// This ensures controlled, accessible UI behavior where interaction outside the target element triggers state changes, a common requirement in UI/UX dropdowns, popovers, and modals.