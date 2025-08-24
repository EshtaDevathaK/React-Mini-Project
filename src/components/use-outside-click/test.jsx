import { useRef, useState } from "react"; 
// 🎤 useRef = to hold DOM node, useState = toggle show/hide content.
// 🍼 We need memory 🧠 for button state and a pointer to the box.

import useOutsideClick from "."; 
// 🎤 Import our custom hook.
// 🍼 Bring in the outside-click guard 🛡️.

export default function UseOnclickOutsideTest() {
  const [showContent, setShowContent] = useState(false); 
  // 🎤 State to track if content box should be visible.
  // 🍼 Start with hidden 🚫.

  const ref = useRef(); 
  // 🎤 Ref points to the content box DOM node.
  // 🍼 "This is the box 📦 I want to protect."

  useOutsideClick(ref, () => setShowContent(false)); 
  // 🎤 Hook will run setShowContent(false) if clicked outside ref.
  // 🍼 If tap outside box → close it ❌.

  return (
    <div>
      {showContent ? (
        <div ref={ref}>
          <h1>This is a random content</h1>
          <p>
            Please click outside of this to close this. 
            It won't close if you click inside of this content
          </p>
        </div>
      ) : (
        <button onClick={() => setShowContent(true)}>
          Show Content
        </button>
      )}
      {/* 🎤 Conditional rendering:
            - If showContent = true → show protected box (with ref).
            - Else → show button that opens it.
          🍼 If hidden → show a button. If clicked → show the box. */}
    </div>
  );
}
