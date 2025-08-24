import { useLayoutEffect } from "react";
import { useState } from "react";

export default function useWindowResize() {
  // 🍼 Baby: Keep window width + height here  
  // 🎤 Interview: local state object to store viewport dimensions
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  // 🍼 Baby: Function to update width + height
  // 🎤 Interview: event handler for "resize" event, reading window.innerWidth/Height
  function handleResize() {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }

  // 🍼 Baby: Run when page loads + when window resizes
  // 🎤 Interview: useLayoutEffect ensures synchronous updates before painting (avoids flicker)
  useLayoutEffect(() => {
    handleResize(); // set first values immediately

    // 🍼 Baby: Listen to resize
    // 🎤 Interview: register resize event listener for continuous tracking
    window.addEventListener("resize", handleResize);

    // 🍼 Baby: Cleanup remove listener
    // 🎤 Interview: cleanup function to prevent memory leaks
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // 🍼 Baby: only run once  
       // 🎤 Interview: empty deps → attach listener once at mount

  // 🍼 Baby: give size back
  // 🎤 Interview: return state object for consumer component
  return windowSize;
}



// 🔑 Core Logic Summary
// 🍼 Baby Summary

// Make a box to store screen width + height.

// Update box when window resizes.

// Show numbers on screen.

// 🎤 Interview Summary

// State (useState) holds the window’s dimensions.

// handleResize updates state with current window.innerWidth/Height.

// useLayoutEffect ensures initial sync update and attaches resize listener once.

// Cleanup removes listener to avoid leaks.

// Consumer reads updated state and re-renders accordingly.