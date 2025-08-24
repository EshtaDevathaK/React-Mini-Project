 
import useLocalStorage from "./useLocalStorage";// 📦 Bring in our custom hook that saves/reads from browser storage

export default function NameSaver(){  
// 🎭 Main component → lets user type and save their name
  const [name, setName] = useLocalStorage('username', '');  
  // 🏷️ name = current username (from localStorage or empty string)  
  // setName = function to change and save it


  return(
    <>  
      {/* 🗂️ Empty wrapper */}
      <h3>Username: {name}</h3>  
      {/* 🖥️ Show the current username */}
      
      <input 
        type="text"  
        value={name}  
        onChange={(e)=> setName(e.target.value)}  
        // 🖊️ Every keystroke updates "name" in state AND localStorage
      />
    </>
  );
}




// App.jsx (example use)

// import NameSaver from './components/NameSaver/NameSaver.jsx';
// function App() {
//   return (
//     <NameSaver />
//   );
// }
// export default App;


// Renders the component

// User types → name updates live

// Refresh page → name still there (saved in localStorage)












// 🎨 Visual Flow (Emoji Flowchart)


// 🖊️ User types in input
//       |
//       v
// ⚡ setName(e.target.value)
//       |
//       v
// 📦 useLocalStorage updates React state
//       |
//       v
// 💾 useEffect saves new name into localStorage
//       |
//       v
// 🔄 On refresh → useLocalStorage loads saved name back
//       |
//       v
// 🖥️ <h3>Username: {name}</h3> shows it on screen


// 🎤 Final Interview Summary (6 lines)

// This project shows how to persist user input (username) using localStorage.

// A custom hook useLocalStorage wraps around useState with extra persistence logic.

// On initial load, it checks if a value exists in localStorage, else uses a default.

// Whenever the state updates, a useEffect syncs the new value into localStorage.

// The NameSaver component uses a controlled input to update username instantly.

// Even after refreshing the page, the username stays saved and visible.