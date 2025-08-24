import useLocalStroage from "./useLocalStorage";  
// 📦 Import a custom hook → it saves theme choice into browser’s localStorage (so memory stays even after refresh)

import './theme.css'  
// 🎨 Import CSS styles that handle light/dark look


export default function LightDarkMode() {  // 🎭 Main component = LightDarkMode switch

  const [theme, setTheme] = useLocalStroage("theme", "dark");    // 🏷️ "theme" is stored in localStorage | default = "dark"  
  // setTheme = button to change theme


  function handleToggleTheme() {  
  // 🔘 Function runs when button is clicked
    setTheme(theme === "light" ? "dark" : "light");  
    // ⚡ If light → change to dark | else → change to light
  }



  console.log(theme);   // 🖥️ Just printing theme in console (for checking)

  return (
    <div className="light-dark-mode" data-theme={theme}>  
      {/* 🎨 Big box → CSS reads `data-theme` attribute to pick colors */}
      <div className="container">
        <p>Hello World !</p>  
        {/* 📝 Text → color changes depending on theme */}
        <button onClick={handleToggleTheme}>Change Theme</button>  
        {/* 🖱️ Button switches theme */}
      </div>
    </div>
  );
}


// 🔘 Button "Change Theme"
//       |
//       v
// 🔀 handleToggleTheme()
//       |
//       v
// 🖍️ setTheme() → changes "theme" (light ↔ dark)
//       |
//       v
// 💾 Saved in localStorage (memory safe after refresh)
//       |
//       v
// 🎨 <div data-theme="light/dark"> → CSS applies different colors



// import LightDarkMode from './components/light-dark-mode';


// function App() {
//   return (

// <LightDarkMode/>
//   );
// }

// export default App;