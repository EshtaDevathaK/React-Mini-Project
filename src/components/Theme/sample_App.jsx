 
import ThemeProvider from "./components/Theme/ThemeProvider.jsx";
import ThemedButton from "./components/Theme/ThemedButton.jsx";

function App() {
  return (
    <ThemeProvider>
       
        <div style={{ padding: "20px" }}>
          <ThemedButton />
        </div>
       
    </ThemeProvider>
  );
}

export default App;



// 🍼 Baby 7 Points (Simple Story Mode)

// ThemeContext.jsx

// It’s like making a magic box 🧰 where we can store the theme (light/dark) and give it to any child component who asks.

// ThemeProvider.jsx

// This is the big parent 👩‍👦.

// It decides whether the room is "light" or "dark" 🌞🌙 using useState.

// It also gives children a switch button to flip between them (toggleTheme).

// Then it says → “Kids, you all can use this box if you need” by wrapping them in ThemeContext.Provider.

// ThemedButton.jsx

// This is the child 👶 who asks, “Mom, what theme are we in right now?”

// It uses useContext to get the answer from the magic box.

// It also gets the remote control button (toggle function).

// When clicked, it flips the room light 🌞↔🌙.

// It even changes its own clothes (CSS style) depending on theme → black shirt on light mode, white shirt on dark mode.

// 👉 So baby-style: Parent decides + Child asks + Magic box carries info.






// 🎤 Interview 7 Points (Pro Mode)

// Context Creation → createContext() in ThemeContext.jsx creates a centralized store for theme-related data.

// Provider Setup → ThemeProvider.jsx uses useState to manage theme and defines toggleTheme for state mutation.

// Value Prop → ThemeContext.Provider exposes both theme (state) and toggleTheme (updater function) to all descendants.

// Consumer Usage → ThemedButton.jsx consumes context with useContext(ThemeContext) instead of prop drilling.

// Dynamic Styling → Inline style dynamically changes backgroundColor and color depending on current theme.

// Reusable Pattern → Any component wrapped inside ThemeProvider can access the same global state without redundant prop passing.

// Scalability & Best Practice → This design separates context creation, provider logic, and consumer components, making the app modular and easy to extend (e.g., add more theme settings like font size, colors, etc.).

// ⚡ Final Interview One-Liner:

// “I used React Context to avoid prop drilling by centralizing theme state in a provider. Components like ThemedButton consume this context to dynamically update UI and trigger theme toggling. This ensures global state management for light/dark mode in a clean, scalable way.”





// 📦 ThemeContext.jsx
// [ createContext() 🪄 ]
//         |
//         v
// 👩‍👧 ThemeProvider.jsx
// [ useState("light") 🌞 ]
// [ toggleTheme() 🔄 ]
//    Provides ↓ value={{theme, toggleTheme}}
//         |
//         v
// 👶 Children Components
//       |
//       v
// 🖱️ ThemedButton.jsx
// [ useContext(ThemeContext) ]
// [ Read theme + toggleTheme ]
//         |
//         v
// 🎨 Button UI updates
// Light ↔ Dark on Click


// 🔍 Simple Step Flow

// ThemeContext.jsx → creates the empty magic box 🎁.

// ThemeProvider.jsx → fills the box with theme (light/dark) + toggle function.

// ThemedButton.jsx → opens the box, reads theme & switches mode when clicked.