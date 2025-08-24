import { useEffect, useState } from "react"; // 📦 Take hooks from React

export default function useLocalStorage(key, initialValue){  
// 🧰 Custom hook → acts like useState but with memory in browser
    const [value, setValue] = useState(()=>{  
    // 🎬 Initialize the state


        const stored = localStorage.getItem(key);  
        // 🔍 Look inside localStorage if something is already saved
        
        return stored !== null ? JSON.parse(stored) : initialValue;  
        // ✅ If found → use that value  
        // ❌ If not found → use initialValue (for NameSaver it’s '')
    });


    useEffect(()=>{  
    // ⚡ Run whenever key or value changes
        localStorage.setItem(key, JSON.stringify(value));  
        // 📝 Save the updated value back into localStorage
    }, [key, value]);  


    return [value, setValue];  
    // 🎁 Give back value + setter → works just like useState
}
