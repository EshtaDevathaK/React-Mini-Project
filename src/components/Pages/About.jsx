export default function About(){
    return <h1>This is the About Page</h1>
}

// 👉 A small function that shows a heading “Welcome to Home Page”.
// 👉 export default means we can use it anywhere by importing.


// 🌐 Browser (URL changes)  
//    ↓  
// 🧭 Router  
//    ├── "/" → 🏠 Home Page (Welcome text)  
//    ├── "/about" → 📖 About Page  
//    └── "/contact" → 📩 Contact Page (email)  

// 👇 Always visible (below pages)  
// 🃏 Card: "Reusable Card"  
// 🃏 Card: "Profile Inside Card" → 👤 ProfileCard


// 🎤 6-Line Interview Summary

// This project uses React Router DOM to handle navigation.

// <Router> wraps the app and enables routing.

// <Link> is used instead of <a> for client-side navigation (no refresh).

// <Routes> contains multiple <Route> elements that map URL → Component.

// Extra components (like Card) can be placed outside routes to stay visible always.

// This structure is the base of Single Page Applications (SPAs).