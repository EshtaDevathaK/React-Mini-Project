// ⭐⭐⭐ STAR RATING COMPONENT ⭐⭐⭐
// ------------------------------------
// This project makes clickable stars 🌟
// Hover = preview rating
// Click = lock rating
// Leave mouse = keep saved rating
// ------------------------------------

import { useState } from "react";
import { FaStar } from "react-icons/fa";   // star icon library
import './styles.css';

// 🎯 Main Component
export default function StarRating({ noOfStars = 5 }) {

  // 💡 State to keep track of "selected stars"
  const [rating, setRating] = useState(0);

  // 💡 State to keep track of "hovered stars"
  const [hover, setHover] = useState(0);

  // ---------------- HANDLERS ----------------
  // ✅ When you click a star → lock rating
  function handleClick(getCurrentIndex) {
    setRating(getCurrentIndex);
  }

  
  // ✅ When mouse enters a star → preview rating
  function handleMouseEnter(getCurrentIndex) {
    setHover(getCurrentIndex);
  }

  // ✅ When mouse leaves → go back to locked rating
  function handleMouseLeave() {
    setHover(rating);
  }

  // ---------------- RETURN UI ----------------
  return (
    <div className="star-rating">
      {
        // Create stars = Array(noOfStars)
        [...Array(noOfStars)].map((_, index) => {
          index += 1; // because array index starts at 0, but stars should start from 1⭐

          return (
            <FaStar
              key={index} // React unique key
              
              // ⭐ If star index <= hover (or rating) → yellow, else black
              className={index <= (hover || rating) ? "active" : "inactive"}  

              // 👆 Click = set rating
              onClick={() => handleClick(index)}

              // 🖱️ Move mouse over = preview stars
              onMouseMove={() => handleMouseEnter(index)}

              // 🖱️ Leave = go back to saved rating
              onMouseLeave={() => handleMouseLeave()}

              size={40} // star size
            />
          );
        })
      }
    </div>
  );
}


// 🍼 Baby 7 Points (simple story-style)

// We made stars using a library icon (FaStar).

// We used two memories (states) → one for clicked stars (rating) and one for hovered stars (hover).

// When I hover mouse on stars → they shine yellow just for preview.

// When I click a star → that number of stars stays yellow (saved rating).

// When I move mouse away → the stars go back to the saved rating.

// Stars before or equal to the rating stay yellow, others stay black.

// CSS helps color the stars → active = yellow ⭐, inactive = black ☆.

// 🎤 Interview 7 Points (technical style)

// This component demonstrates controlled UI state management with React Hooks (useState).

// It uses two states: rating (persistent selection) and hover (temporary preview).

// Stars are dynamically created using Array(noOfStars).map(), ensuring scalability.

// Each star is an interactive element with event handlers (onClick, onMouseMove, onMouseLeave).

// Conditional class assignment (active vs inactive) achieves visual feedback.

// The design cleanly separates logic (JSX + state) and style (CSS classes).

// This project shows reusable component design → number of stars is configurable with a prop (noOfStars).