import { useRef } from "react";

export default function ScrollToSection() {
  // 🧸 ref will help us "point" to a specific section (3rd card here)
  const ref = useRef();

  // 📦 fake data for cards (each card has color, height, label)
  const data = [
    {
      label: "First Card",
      style: {
        width: "100%",
        height: "600px", // makes card tall
        background: "red", // red card
      },
    },
    {
      label: "Second Card",
      style: {
        width: "100%",
        height: "600px",
        background: "grey",
      },
    },
    {
      label: "Third Card", // ✅ we will scroll to this card
      style: {
        width: "100%",
        height: "600px",
        background: "blue",
      },
    },
    {
      label: "Fourth Card",
      style: {
        width: "100%",
        height: "600px",
        background: "green",
      },
    },
    {
      label: "Fifth Card",
      style: {
        width: "100%",
        height: "600px",
        background: "orange",
      },
    },
  ];

  // 🎯 scroll to the selected section (3rd card)
  function handleScrollToSection() {
    // 📏 get distance of that card from the top of *viewport*
    let pos = ref.current.getBoundingClientRect().top;

    // 🖥️ scroll window to that position
    window.scrollTo({
      top: pos, // move screen to that Y position
      behavior: "smooth", // smooth animation
    });
  }

  return (
    <div>
      <h1>Scroll to a particular section</h1>

      {/* 🎯 clicking this scrolls to 3rd card */}
      <button onClick={handleScrollToSection}>Click To Scroll</button>

      {/* 🔄 render cards one by one */}
      {data.map((dataItem, index) => (
        // 🧷 attach ref ONLY to the 3rd card (index === 2)
        <div ref={index === 2 ? ref : null} style={dataItem.style}>
          <h3>{dataItem.label}</h3>
        </div>
      ))}
    </div>
  );
}
