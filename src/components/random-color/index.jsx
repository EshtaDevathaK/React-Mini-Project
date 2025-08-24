import { useEffect, useState } from "react";   // hooks

export default function RandomColor() {
  const [typeOfColor, setTypeOfColor] = useState("hex"); // mode -> hex/rgb
  const [color, setColor] = useState("#000000");         // store final color

  function randomColorUtility(length) {
    // 🎲 Utility: generates random number between 0 and (length-1).
    // Example: If length=16 (for hex digits), it may return 0 → pick '0' OR 15 → pick 'F'
    return Math.floor(Math.random() * length);
  }

  function handleCreateRandomHexColor() {
    // 🔹 HEX Example: "#678765"
    // Steps:
    // 1. Hexadecimal palette (0–9 + A–F).
    // 2. Start with "#" symbol.
    // 3. Loop 6 times → pick random values from hex[].
    // 4. Join → becomes "#A3F5B9" etc.
    // Real-time analogy: Like spinning a "lucky wheel" 6 times to choose 6 characters.
    const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexColor = "#";

    for (let i = 0; i < 6; i++) {
      hexColor += hex[randomColorUtility(hex.length)]; //“This line picks a random character from the hex array (using randomColorUtility(hex.length)), and adds it to hexColor in each loop, so after 6 rounds it builds a complete 6-digit hex color code.”
    // First loop → adds the index place 12 random digit
    // Second loop → adds another random digit
    // ... continues until 6 random digits are added
    }
    setColor(hexColor);  // update UI with new hex
  }

  function handleCreateRandomRgbColor() {
    // 🔹 RGB Example: "rgb(123,45,200)"
    // Steps:
    // 1. Random values for red, green, blue (0–255).
    // 2. Combine as string → rgb(r,g,b).
    // Real-time analogy: Mixing 3 paint buckets (R, G, B), each bucket has 256 levels of intensity.
    const r = randomColorUtility(256);
    const g = randomColorUtility(256);
    const b = randomColorUtility(256);

    setColor(`rgb(${r},${g}, ${b})`);  // update UI with new rgb
  }

  useEffect(() => {
    // ⚡ Side-effect: Whenever typeOfColor changes, auto-generate a color.
    // Example: If user switches to RGB → immediately generate new RGB background.
    if (typeOfColor === "rgb") handleCreateRandomRgbColor();
    else handleCreateRandomHexColor();
  }, [typeOfColor]);

  return (
    <div
      style={{
        width: "100vw",    // full screen width
        height: "100vh",   // full screen height
        background: color, // applied color
      }}
    >
      {/* Mode switch buttons */}
      <button onClick={() => setTypeOfColor("hex")}>Create HEX Color</button>
      <button onClick={() => setTypeOfColor("rgb")}>Create RGB Color</button>

      {/* Generate new color based on mode */}
      <button
        onClick={
          typeOfColor === "hex"
            ? handleCreateRandomHexColor
            : handleCreateRandomRgbColor
        }
      >
        Generate Random Color
      </button>

      {/* Display Info */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
          fontSize: "60px",
          marginTop: "50px",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {/* Title changes based on mode */}
        <h3>{typeOfColor === "rgb" ? "RGB Color" : "HEX Color"}</h3>
        {/* Actual color value shown */}
        <h1>{color}</h1>
      </div>
    </div>
  );
}



// 🔎 Final Summary (Real-time View)

// randomColorUtility → 🎲 acts like a dice, giving random numbers.

// handleCreateRandomHexColor → 🎨 builds a #hexcode by randomly choosing 6 characters.

// handleCreateRandomRgbColor → 🖌 mixes 3 paint buckets (R,G,B) into a final color.

// useEffect → ⚡ auto-refreshes background whenever user switches mode (HEX ↔ RGB).

// Buttons → 🎛 user controls to switch modes or manually generate new color.

// UI → Full screen background changes instantly + shows text of color.


// 📊 Flowchart (Emoji Style)

// [ Start App ]
//      |
//      v
// [ State: type=hex , color=#000000 ]
//      |
//      v
// [ useEffect fires → hex color created ]
//      |
//      v
// [ User clicks button ]
//    ├─> "HEX" → change mode → auto generate hex → update background
//    ├─> "RGB" → change mode → auto generate rgb → update background
//    └─> "Generate" → random new color based on current mode
//      |
//      v
// [ Background updates + Display new value ]
