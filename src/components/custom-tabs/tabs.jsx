import { useState } from "react"; // Import React state

// Tabs component receives props from TabTest
// check- tab-test.jsx for enquiries : 
export default function Tabs({ tabsContent, onChange }) {
  const [currentTabIndex, setCurrentTabIndex] = useState(0); 
  // State to keep track of the active tab (default = first tab)

  // When a tab is clicked
  function handleOnClick(getCurrentIndex) {
    setCurrentTabIndex(getCurrentIndex); // Update current tab state
    onChange(getCurrentIndex); // Call parent function (log tab index)
  }

  return (
    <div className="wrapper">
      {/* Tab heading buttons */}
      <div className="heading"> 
        {tabsContent.map((tabItem, index) => 
        
        // Check if active → If currentTabIndex === index, add "active" class → highlights the clicked tab
        (   
          <div
            className={`tab-item ${currentTabIndex === index ? "active" : ""}`} 
            // Add "active" class if current tab is selected
            onClick={() => handleOnClick(index)} // Change tab on click
            key={tabItem.label} // Unique key for React
          >
            <span className="label">{tabItem.label}</span> 
            {/* Display tab label */}
          </div>
        ))}
      </div>

      {/* Tab content section */}
      <div className="content" style={{ color: "red" }}>
        {/* Show content of active tab */}
        {tabsContent[currentTabIndex] && tabsContent[currentTabIndex].content}
      </div>
    </div>
  );
}



// 🔹 What Happens When You Click

// Initial State

// currentTabIndex = 0 (by default).

// So Tab 1 is active, and content shown is:
// 👉 This is Tab 1 Content.

// When You Click Tab 2

// handleOnClick(1) is called.

// setCurrentTabIndex(1) updates the state.

// onChange(1) tells parent "Tab 2 is clicked".

// Now Tab 2 is active, and content shown is:
// 👉 This is Tab 2 Content.

// If You Click Tab 1 Again

// handleOnClick(0) updates state back to 0.

// Tab 1 becomes active again.

// Content changes back to:
// 👉 This is Tab 1 Content.