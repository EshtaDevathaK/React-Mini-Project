import { useState } from "react";
import ThemeContext from "./ThemeContext.jsx";
const ThemeProvider = ({ children }) =>{

    const [theme, setTheme] = useState("light");
// BELOW PLEASE IGNORE FOR DEFAULT Sttate
    // Only after click the light state is flipped untill then we have darkBackground
    const toggleTheme = () => setTheme(prev => (prev === "light" ? "dark" : "light"));

    return (
        // theme, toggleTheme - these both are created here first and then send to 
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider; // ✅ Proper default export