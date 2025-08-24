import { useEffect, useState } from "react";  
// 🧩 Take React tools: useState (remember things), useEffect (do things when page changes)

import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";  
// 🎯 Fancy left + right arrow buttons from react-icons library

import "./styles.css";  
// 🎨 Clothes (CSS) for our slider

// PART 2

export default function ImageSlider({ url, limit = 5, page = 1 }) {  
// 🎭 Main slider component | takes url (API), limit (how many pics), page (which page)


// PART 3
  const [images, setImages] = useState([]);  
  // 🖼️ List of all images (starts empty)

  const [currentSlide, setCurrentSlide] = useState(0);  
  // 🎞️ Which image is showing right now (starts at first one)

  const [errorMsg, setErrorMsg] = useState(null);  
  // ⚠️ If something goes wrong, save the error here

  const [loading, setLoading] = useState(false);  
  // ⏳ true = still fetching images


// PART 4
  async function fetchImages(getUrl) {  
  // 📞 Function to fetch images from API
    try {
      setLoading(true);  
      // ⏳ Start loading

      const response = await fetch(`${getUrl}?page=${page}&limit=${limit}`);  
      // 🌐 Call API: give me "limit" images from "page"

      const data = await response.json();  
      // 📦 Turn response into usable JSON

      if (data) {  
        // ✅ If data came back
        setImages(data);  
        // 🖼️ Save all images
        setLoading(false);  
        // 🏁 Stop loading
      }
    } catch (e) {  
      // ❌ If something goes wrong
      setErrorMsg(e.message);  
      // ⚠️ Save error
      setLoading(false);  
      // 🛑 Stop loading
    }
  }


// PART 5
  function handlePrevious() {  
  // 👈 When left arrow clicked
    setCurrentSlide(currentSlide === 0 ? images.length - 1 : currentSlide - 1);  
    // 🌀 If on first image → jump to last | else go one back
  }

  function handleNext() {  
  // 👉 When right arrow clicked
    setCurrentSlide(currentSlide === images.length - 1 ? 0 : currentSlide + 1);  
    // 🌀 If on last image → go back to first | else go forward one
  }


// PART 6
  useEffect(() => {  
  // ⚡ Run when "url" changes
    if (url !== "") fetchImages(url);  
    // 📞 Only fetch if url is not empty
  }, [url]);  


  console.log(images);

// PART 7
  if (loading) {  
    return <div>Loading data ! Please wait</div>;  
    // ⏳ Show loading message
  }

  if (errorMsg !== null) {  
    return <div>Error occured ! {errorMsg}</div>;  
    // ⚠️ Show error message
  }


  
  // PART 8
  
    return (
    <div className="container">  
      {/* 🏠 Big box for slider */}

      <BsArrowLeftCircleFill
        onClick={handlePrevious}
        className="arrow arrow-left"
      />  
      {/* 👈 Left arrow button */}

      {images && images.length
        ? images.map((imageItem, index) => (
            <img
              key={imageItem.id}
              alt={imageItem.download_url}
              src={imageItem.download_url}
              className={
                currentSlide === index
                  ? "current-image"
                  : "current-image hide-current-image"
              }
            />
          ))
        : null}  
      {/* 🖼️ Show all images but hide the ones not equal to currentSlide */}

      <BsArrowRightCircleFill
        onClick={handleNext}
        className="arrow arrow-right"
      />  
      {/* 👉 Right arrow button */}

      <span className="circle-indicators">  
        {/* ⚪ Dots for navigation */}
        {images && images.length
        // “In .map, the first parameter is always the item (object). The second is always the index. If I don’t need the first, 
        // I put _ just to skip it. The index doesn’t depend on ignoring — it’s always there.”
          ? images.map((_, index) => (
              <button
                key={index}
                className={
                  currentSlide === index
                    ? "current-indicator"
                    : "current-indicator inactive-indicator"
                }
                onClick={() => setCurrentSlide(index)}
              ></button>
            ))
          : null}
      </span>
    </div>
  );
}



// function App() {
//   return (

//     <ImageSlider
//       url={"https://picsum.photos/v2/list"}
//       page={"1"}
//       limit={"10"}
//     />
//   );
// }

// export default App;



// 🔍 API URL (https://picsum...) 
//       |
//       v
// 📞 fetchImages() → 📦 get JSON data → save to 🖼️ images[]
//       |
//       v
// 🎞️ currentSlide (starts at 0)
//       |
//       ├── 👈 Left Arrow → handlePrevious()
//       |
//       ├── 👉 Right Arrow → handleNext()
//       |
//       └── ⚪ Circle buttons → setCurrentSlide(index)
//       |
//       v
// 🖼️ Show image[ currentSlide ] on screen




// 🎤 Final Interview Summary (6 lines)

// This slider fetches images dynamically from an API using fetch inside React.

// State variables track images, current slide index, loading, and errors.

// handleNext and handlePrevious let users cycle infinitely through images.

// useEffect ensures images load automatically when the component mounts or URL changes.

// Only the current image is shown using conditional CSS classes.

// Circle indicators give quick navigation and visual feedback for the active slide.
