import { createContext } from "react";

const ThemeContext = createContext(); // ✅ create context object

export default ThemeContext;          // ✅ export it as default

// Great question! But ❌ No, you cannot use:
// export default function ThemeContext = () => createContext(); // context created

