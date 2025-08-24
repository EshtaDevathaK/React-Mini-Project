import { useState } from "react";
import Modal from "./modal"; // importing child component
import "./modal.css";

export default function ModalTest() {
  // ✅ Step 1: State to control modal visibility (true = show, false = hide)
  const [showModalPopup, setShowModalPopup] = useState(false);

  // ✅ Step 2: Toggle modal open/close
  // Based on Click state flips
  function handleToggleModalPopup() {
    setShowModalPopup(!showModalPopup);
  }

  // ✅ Step 3: Function to close modal (sets state = false)
  function onClose() {
    // Based on Click state sets to false
    setShowModalPopup(false);
  }


  return (
    <div>
      {/* ✅ Button to open modal */}
      <button onClick={handleToggleModalPopup}>Open Modal Popup</button>

      {/* ✅ Conditional Rendering → show modal ONLY when state = true */}
      {/* Parent passes header/body/footer as props, so the same Modal component can look different each time */}
      {showModalPopup && (
        <Modal
          id={"custom-id"} // unique ID
          header={<h1>Customized Header</h1>} // passing custom header
          footer={<h1 style={{color:"black"}}>Customized Footer</h1>} // passing custom footer
          onClose={onClose} // function to close modal
          body={<div style={{color:"black"}}>Customized body</div>} // custom body
        />
      )}
    </div>
  );
}


// 🧑‍💻 Interviewer-Oriented Key Explanations

// If asked, you should explain:

// State Management – Why useState controls modal visibility.

// Conditional Rendering – Why modal only renders when showModalPopup === true.

// Props Passing – How parent customizes header, body, footer, and passes onClose.

// Reusable Component – Modal works for any parent by swapping props.

// Styling & Animation – CSS makes it appear on top and slide-in effect.

// Close Logic – Close button calls onClose → updates parent state → unmounts modal.



// ✅ So summary for you to say:

// ModalTest.jsx → Parent, controls visibility (state, toggle, close).

// Modal.jsx → Child, reusable popup, shows UI, uses props + close callback.

// modal.css → Styling, separates overlay (background) vs popup box.