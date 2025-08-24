// src/App.jsx

// ✅ React core
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// ✅ Our components
import Card from "./components/Cards/Card";
import ProfileCard from "./components/Cards/ProfileCard";

// ✅ Pages
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <Router>
      {/* 
        🌟 Navigation Bar 
        - Using <Link> for client-side routing
        - No page reload, React handles it
      */}
      {/* 👉 Navigation bar: 3 clickable links 🚪 (Home, About, Contact).
   👉 No refresh, React switches pages instantly. */}
      <nav style={{ padding: "10px", backgroundColor: "#ddd" }}>
        <Link to="/" style={{ margin: "10px" }}>Home</Link>
        <Link to="/about" style={{ margin: "10px" }}>About</Link>
        <Link to="/contact" style={{ margin: "10px" }}>Contact</Link>
      </nav>

      { /* 
        🌟 Routes Section 
        - Each <Route> points to a Page component

        👉 Routes = Map 🗺️ of which page to show for which URL.

      / → Home

      /about → About

      /contact → Contact
      */ }
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* 
        🌟 Example Usage of Cards 
        - Always visible, below the page content
      */}



      <div style={{ marginTop: "20px" }}>
        <Card title="Reusable Card">
          This Card is always visible, no matter which page you are on.
        </Card>

        <Card title="Profile Inside Card">
          <ProfileCard />
        </Card>
      </div>

      {/* 👉 Extra demo section.
👉 Cards are always visible, even when you switch pages.
👉 One card shows text, another card shows a ProfileCard (not shown yet, maybe another component). */}
    </Router>
  );
}

export default App;
