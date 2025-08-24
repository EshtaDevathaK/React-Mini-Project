import { useEffect, useState } from "react"; 
// 🧩 Bring in React tools: useState (to remember things) and useEffect (to do something when page loads)

import User from "./user"; 
// 📦 Import the User component (separate box that shows user details)

import './style.css'; 
// 🎨 Import styles (clothes for our app)

export default function GithubProfileFinder() { 
// 🎭 Main function (our stage) called GithubProfileFinder


  const [userName, setUserName] = useState("sangammukherjee"); 
  // 🏷️ userName = what we type in box | starts with "sangammukherjee"
  // setUserName = button to change that value

  const [userData, setUserData] = useState(null); 
  // 📊 userData = details of GitHub person | starts empty (null)

  const [loading, setLoading] = useState(true); 
  // ⏳ loading = true means "we are waiting for data"

  async function fetchGithubUserData() { 
  // 📞 Call GitHub and ask "Hey, give me info about this user"
    setLoading(true); 
    // ⏳ say "still loading"

    const res = await fetch(`https://api.github.com/users/${userName}`); 
    // 🌐 fetch user details from GitHub

    const data = await res.json(); 
    // 📦 turn that response into readable JSON

    if (data) { 
      // ✅ If data exists
      setUserData(data); 
      // 🛒 save it in our basket

      setLoading(false); 
      // 🏁 say "done loading"

      setUserName('') 
      // 🧹 clear search box after showing result
    }
  }

  function handleSubmit() { 
  // 👆 when button clicked, call fetch function
    fetchGithubUserData()
  }

  useEffect(() => { 
  // ⚡ Run one time when page first loads
    fetchGithubUserData(); 
  }, []);

  if (loading) { 
  // ⏳ If still waiting
    return <h1>Loading data ! Please wait</h1>; 
    // 🖥️ Show loading message
  }

  return ( 
    <div className="github-profile-container"> 
      {/* 🎁 Main container */}
      <div className="input-wrapper"> 
        {/* 🔍 Input + Button */}
        
        <input
          name="search-by-username"
          type="text"
          placeholder="Search Github Username..."
          value={userName} 
          // 📌 Controlled input tied to userName
          onChange={(event) => setUserName(event.target.value)} 
          // 🖊️ Every keystroke updates userName
        />
        <button onClick={handleSubmit}>Search</button> 
        {/* 🖱️ Button calls handleSubmit */}
      </div>

      {userData !== null ? <User user={userData} /> : null} 
      {/* 👤 If userData exists → show User component */}
    </div>
  );
}


// 🎤 Final Summary for Interview (6 lines)

// This project fetches real-time user data from the GitHub API using fetch inside React.

// It uses useState to manage search input, API response, and loading state.

// useEffect ensures that a default profile loads when the app starts.

// The User component cleanly displays avatar, name, join date, repos, followers, and following.

// Controlled inputs allow live updates of the username before searching.

// The design is styled with CSS to look like a neat, centered GitHub profile card.