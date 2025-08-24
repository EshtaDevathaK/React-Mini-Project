import { useEffect, useState } from "react"; 
// 🎤 React built-in hooks are imported. 
// 🍼 useState = store things, useEffect = do something after render.


export default function useFetch(url, options = {}) { 
// 🎤 Custom hook "useFetch" takes a URL + extra fetch options.
// 🍼 This is our helper function that goes online and gets stuff.

  const [data, setData] = useState(null); 
  // 🎤 "data" will hold the API response. Default = null.
  // 🍼 This is where the fetched info will be saved.

  const [pending, setPending] = useState(false); 
  // 🎤 "pending" manages the loading state (true/false).
  // 🍼 Tells us if we are waiting ⏳ for data.

  const [error, setError] = useState(null); 
  // 🎤 "error" holds any error messages.
  // 🍼 If something breaks ❌, we keep the message here.

  async function fetchData() { 
  // 🎤 Async function to perform fetch operation.
  // 🍼 A worker robot 🤖 that goes and gets data.

    setPending(true); 
    // 🎤 Mark as loading before starting fetch.
    // 🍼 Show "loading..." first.

    try { 
      const response = await fetch(url, { ...options }); 
      // 🎤 Await the fetch call with provided URL & options.
      // 🍼 Go online 🌐 and wait for answer.

      if (!response.ok) throw new Error(response.statusText); 
      // 🎤 Check HTTP response; throw error if status != 200-299.
      // 🍼 If server says "bad", we shout error.

      const result = await response.json(); 
      // 🎤 Parse JSON body of response.
      // 🍼 Change data from "computer talk" ➝ JS object.

      setData(result); 
      // 🎤 Save parsed result in state.
      // 🍼 Put the data safely in our box 📦.

      setError(null); 
      // 🎤 Reset error state if success.
      // 🍼 No error this time 👍.

      setPending(false); 
      // 🎤 Loading is finished.
      // 🍼 Stop the "loading..." now.

    } catch (e) { 
      setError(`${e}. Some Error Occured`); 
      // 🎤 Catch network or parsing errors & store them.
      // 🍼 If broken, show the reason.

      setPending(false); 
      // 🎤 Make sure we remove loading state on failure too.
      // 🍼 Stop loading ⏳ even if failed.
    }
  }

  useEffect(() => { 
    fetchData(); 
    // 🎤 Run fetchData on mount & whenever URL changes.
    // 🍼 When we start or change link 🔗, fetch again.
  }, [url]);

  return { data, error, pending }; 
  // 🎤 Return an object interface for consuming component.
  // 🍼 Give back 3 things: data, error, loading state.
}


// 🎯 Final Core Logic Summary
// 🍼 Baby summary

// This is a magic helper that fetches data from the internet.

// It gives you 📦 data, ⏳ loading status, and ❌ error message.

// It runs every time you change the link you give it.

// 🎤 Professional summary

// useFetch is a custom hook encapsulating fetch logic with proper state management.

// It exposes a clean { data, error, pending } API for consumers, handling loading, success, and failure.

// It leverages useEffect for dependency-based re-fetching and async/await for asynchronous flow, making it reusable across multiple components.