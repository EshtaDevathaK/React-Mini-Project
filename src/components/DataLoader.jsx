import { useEffect, useState } from "react";


export default function DataLoader(){
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState([]); // initial users are empty

//     - `useEffect` takes **two arguments**:
//     1. A function (`() => { ... }`) – what to run
//     2. A dependency array (`[]`) – **when** to run it

// Putting the `[]` last tells React:

// > “Run this effect only once after mount, and never again unless dependencies change.”

useEffect( ()=> {
       setTimeout( ()=>{
           // Never forget give the var name for the user-Data that must in 
    setUsers([
        {id: 1 , name: "Devatha"},
        {id: 2 , name: "Fahad"},
        {id: 3 , name: "Taj-ma"},
        {id: 4 , name: "Noel"}
    ]);    setLoading(false);   // users list tend to display then loading Bcomes false

    }, 2000) // --> setTimeOut func ends here saying it Bcomes 2 sec delay


} // --> useEffect ends Here
, []); // ---> React runs the effect once after the initial render ([] means run only once)

return (
    <>
    <div style={{ padding: "20px", color: "yellowgreen" }}>
        <h2>Users</h2>
      {
      loading 
      ? <p  style={{ padding: "20px", color: "White" }}>Loading....</p> 
      : ( users.map((user)=> (

            <p key = {user.id}>  {user.name} </p> // key must come inside tag like a class name, its an Unique identifier
            
        ))// users.map ends here which we finish with bracket

      )}

    </div>
    </>
);
}



// import { useState } from 'react'

// import DataLoader from './components/DataLoader.jsx';
// function App() {
//   return (
//     <DataLoader />
//   );
// }

// export default App;








// Perfect 🚀 You just built a **fake API-style data loader** in React.
// Here’s the breakdown in our **3-style summary format**:

// ---

// ## 🍼 Baby Summary

// * At first, screen says **Loading...** because `loading = true`.
// * After 2 seconds, `setTimeout` runs → adds a **list of names** (users) and changes `loading` to false.
// * Now, instead of “Loading…”, the **names appear on screen**.
// * The `key={user.id}` helps React keep track of each name.

// ---

// ## 🎓 Professional Summary

// * `useState` manages **two states**: `loading` (boolean) and `users` (array).
// * `useEffect` with `[]` dependency simulates **componentDidMount**, running only once.
// * Inside it, `setTimeout` mimics a **delayed async API call** (2s).
// * Once data is “fetched”, `setUsers([...])` updates state, and `setLoading(false)` toggles UI from loading → data.
// * Conditional rendering:

//   * If `loading` is true → render `<p>Loading...</p>`
//   * Else → render `users.map()` loop.
// * Each mapped element has a **unique key prop** for efficient React reconciliation.
// * Demonstrates a **real-world pattern**: loading state + delayed data fetching.

// ---

// ## 📊 Final Preview Summary

// ➡️ Screen first shows:

// ```
// Users
// Loading...
// ```

// ⏳ After 2 seconds:

// ```
// Users
// Devatha
// Fahad
// Taj-ma
// Noel
// ```

// ---

// Do you want me to now make the **flowchart of “loading → useEffect → setTimeout → state update → UI change”** (with arrows + boxes like your emoji diagrams)?
