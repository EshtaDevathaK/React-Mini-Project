import { useEffect } from "react";
import { useState } from "react";

export default function useLocalStorage(key, defaultValue) {
  // 🧰 Custom hook → works like useState but ALSO saves in localStorage
  const [value, setValue] = useState(() => {
    // 🏷️ value = current state | setValue = update function
    let currentValue;

    try {
      currentValue = JSON.parse(
        localStorage.getItem(key) || String(defaultValue)
      );
      // 🔍 Try reading from localStorage → if nothing → use default
    } catch (error) {
      console.log(error);
      currentValue = defaultValue;
      // ⚠️ If error, just use default value
    }

    return currentValue;
    // 🎁 Give back this value to useState
  });



  useEffect(() => {
    // ⚡ Run whenever value changes
    localStorage.setItem(key, JSON.stringify(value));
    // 📝 Save the value back into localStorage
  }, [key, value]);



  return [value, setValue];
  // 🎁 Return just like useState → [theme, setTheme]
}



// 🖱️ Button Click
//      |
//      v
// ⚡ handleToggleTheme()
//      |
//      v
// 🎭 setTheme(light <-> dark)
//      |
//      v
// 📦 useLocalStorage → saves new theme in localStorage
//      |
//      v
// 🎨 CSS looks at data-theme="light/dark"
//      |
//      v
// 🖼️ Page background, text & button colors change instantly



// 🎤 Final Interview Summary (6 lines)

// This app uses a custom hook useLocalStorage to persist the theme (light/dark).

// It behaves like useState but also writes/reads values from browser storage.

// A button toggles the theme between light and dark dynamically.

// The data-theme attribute controls CSS variables to change colors smoothly.

// The design updates instantly with a transition effect.

// Even after refreshing, the chosen theme remains saved due to localStorage.