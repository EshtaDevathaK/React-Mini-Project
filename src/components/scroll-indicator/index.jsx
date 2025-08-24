import { useEffect, useState } from "react";
import "./scroll.css";

export default function ScrollIndicator({ url }) {
  // ⭐ Step 1: declare states
  const [data, setData] = useState([]);             // store API data
  const [loading, setLoading] = useState(false);    // loading status
  const [errorMessage, setErrorMessage] = useState(""); // error message if API fails
  const [scrollPercentage, setScrollPercentage] = useState(0); // % how much page scrolled

  // ⭐ Step 2: fetch API data
  async function fetchData(getUrl) {
    try {
      setLoading(true); // show loading before fetch starts
      const response = await fetch(getUrl); // call the API
      const data = await response.json();   // convert response to JSON
      
      // check if products exist
      if (data && data.products && data.products.length > 0) {
        setData(data.products); // save products in state
        setLoading(false);      // stop loading after data received
      }
    } catch (e) {
      // ⭐ try/catch → catch any error in fetching
      console.log(e); 
      setErrorMessage(e.message); // store error message in state
    }
  }

  // ⭐ Step 3: run fetch only once when url changes
  useEffect(() => {
    fetchData(url);
  }, [url]);

  // ⭐ Step 4: handle scroll event → calculate scroll % 
  function handleScrollPercentage() {
    // get how much scrolled from top
    const howMuchScrolled =
      document.body.scrollTop || document.documentElement.scrollTop;

    // total scrollable height = full page height - viewport height
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    // formula: (scrolled / scrollable) × 100 = scroll percentage
    setScrollPercentage((howMuchScrolled / height) * 100);
  }

  // ⭐ Step 5: add scroll listener once
  useEffect(() => {
    window.addEventListener("scroll", handleScrollPercentage);

    // cleanup → remove scroll listener when component unmounts
    return () => {
      window.removeEventListener("scroll", handleScrollPercentage);
    };
  }, []);

  // ⭐ Step 6: handle error
  if (errorMessage) {
    return <div>Error ! {errorMessage}</div>;
  }

  // ⭐ Step 7: handle loading
  if (loading) {
    return <div>Loading data ! Please wait</div>;
  }

  // ⭐ Step 8: render UI
  return (
    <div>
      {/* top heading + progress bar */}
      <div className="top-container">
        <h1>Custom Scroll Indicator</h1>
        <div className="scroll-progress-tracking-container">
          <div
            className="current-progress-bar"
            // dynamic width grows as user scrolls
            style={{ width: `${scrollPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* API product titles */}
      <div className="data-container">
        {data && data.length > 0
          ? data.map((dataItem) => <p>{dataItem.title}</p>)
          : null}
      </div>
    </div>
  );
}


// 🌱 Baby-style keywords inside code (so you never confuse)

// viewport (clientHeight) → only the part of page you can see now on screen (no scrolling).

// scrollHeight → the full page height (visible + hidden below).

// scrollTop → how much you already scrolled from the top.

// scrollable height → scrollHeight - clientHeight = area you can scroll.

// scroll % formula → (scrolled ÷ scrollable height) × 100.

// try/catch → try to fetch API, if error happens, catch it safely without crashing.

// 🎤 Final Interview Explanation (plain English you can speak)

// "This component fetches data from an API and shows product titles.
// It also tracks how much of the page is scrolled by calculating scroll percentage.
// We use scrollTop to know how far user has scrolled, scrollHeight for total page height, and clientHeight for the visible viewport height.
// The formula (scrollTop ÷ (scrollHeight - clientHeight)) × 100 gives us the scroll percentage, which we use to update a progress bar at the top.
// I also used try/catch to safely handle API errors and loading states."