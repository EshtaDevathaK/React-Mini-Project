import { useRef } from "react";
import useFetch from "../use-fetch"; 
// 🔹 custom hook (fetch data from API)

export default function ScrollToTopAndBottom() {
  // ✅ useFetch gives us 3 states: data, error, pending
  const { data, error, pending } = useFetch(
    "https://dummyjson.com/products?limit=100", // fetch 100 products
    {}
  );

  // ✅ useRef for bottom marker (invisible but used to jump scroll)
  const bottomRef = useRef(null);

  // ✅ scroll page to very top (viewport top = 0)
  function handleScrollToTop() {
    window.scrollTo({
      top: 0,          // 📍 scroll to 0px from top (viewport start)
      left: 0,
      behavior: "smooth", // 🌀 smooth animation scroll
    });
  }

  // ✅ scroll page to very bottom (where bottomRef is)
  function handleScrollToBottom() {
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
    // 📍 "scrollIntoView" → make the element appear inside viewport
  }

  // ✅ if error, show message
  if (error) {
    return <h1>Error occured ! Please try again.</h1>;
  }

  // ✅ if still loading, show loading text
  if (pending) {
    return <h1>Loading ! Please wait</h1>;
  }

  return (
    <div>
      <h1>Scroll To Top And Bottom Feature</h1>
      <h3>This is the top section</h3>

      {/* 🔘 button to jump bottom */}
      <button onClick={handleScrollToBottom}>Scroll To Bottom</button>

      {/* 📝 product list from API */}
      <ul style={{ listStyle: "none" }}>
        {data && data.products && data.products.length
          ? data.products.map((item) => <li>{item.title}</li>)
          : null}
      </ul>

      {/* 🔘 button to jump top */}
      <button onClick={handleScrollToTop}>Scroll To Top</button>

      {/* 📍 invisible marker for bottom */}
      <div ref={bottomRef}></div>
      <h3>This is the bottom of the page</h3>
    </div>
  );
}


// ✅ App.jsx usage:
// import ScrollToTopAndBottom  from './components/scroll-to-top-and-bottom';
// function App() {
//   return <ScrollToTopAndBottom />;
// }
// export default App;



// 🔑 Keywords explanation (child-level)

// Viewport = what you can see on your laptop/mobile screen right now (visible window part).

// Top = 0px → very beginning of page (top of viewport).

// Bottom = the last element (bottomRef) is pulled into the viewport.

// scrollIntoView = “bring me into your screen please.”

// window.scrollTo = “go to this position in the page.”

// 🎤 Interview simple script:

// 👉 This project shows how to scroll to the top or bottom of a long page.
// 👉 I used a custom hook (useFetch) to load 100 dummy products.
// 👉 I displayed them in a list so the page becomes scrollable.
// 👉 For scroll to top, I used window.scrollTo({top:0, behavior:"smooth"}).
// 👉 For scroll to bottom, I used useRef + scrollIntoView() to jump down.
// 👉 This is a simple example of controlling scroll with viewport and React refs.