import { useContext } from "react";

import ThemeContext from "./ThemeContext.jsx";

const ThemedButton = () => {
    
    // Both are Received from ThemeProvider where we First declared Both state
 const {theme, toggleTheme} = useContext(ThemeContext);

 return(
    <>
     <button 
     onClick={toggleTheme}
    // Default useState(" light ")
    // If theme is "light" → show black bg → tell user: "show light mode"
    // If theme is "dark" → show white bg → tell user: "show dark mode"
     style={{
        backgroundColor: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
        padding: "20px",
        margin: "20px",
        border: "2px solid green",
        borderRadius: "10px"
     }}>
  Switch to {theme === "light" ? "dark" : "light"} Mode
     </button>
    </>
 );
}
export default ThemedButton;