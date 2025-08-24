// Parent passes header/body/footer as props, so the same Modal component can look different each time
export default function Modal({ id, header, body, footer, onClose }) {
  return (
    // className here is for styling & then no other use
    <div id={id || "Modal"} className="modal">

      <div className="modal-content">

        <div className="header">
          {/* Child-to-parent communication – onClose prop lets child trigger parent’s state change. Example: clicking “X” in child calls parent’s setShowModalPopup(false) */}
          <span onClick={onClose} className="close-modal-icon">&times;</span>
          <h2>{header ? header : "Header"}</h2>
        </div>
        
        <div className="body">
          {body ? (
            body
          ) : (
            <div>
              <p style={{color: "black"}}>Fall back Option When Customization for body is NOT!! is set</p>
            </div>
          )}

        </div>
        <div className="footer">{footer ? footer : <h2>Footer</h2>}</div>
      </div>
    </div>
  );
}

// Parent decides what to put in each slot → sometimes a custom toy (custom JSX), sometimes nothing (then child fills it with default).
// That’s why child checks header/body/footer separately → to show either parent’s gift or its own fallback.
// So the split is just for flexibility: parent can change only the part it needs without touching the whole box.


// (Child Component)

// This is the popup box itself.
// It receives data from parent as props and decides how to display.

//1.  export default function Modal({ id, header, body, footer, onClose }) { ... }
// id → unique ID (optional).
// header → custom header text/content.
// body → custom body content.
// footer → custom footer content.
// onClose → function to close modal (comes from parent).


{/* 2.  <span onClick={onClose} className="close-modal-icon">&times;</span> */}
// The × button calls parent’s onClose().
// This is how child can talk back to parent.


//  3. {header ? header : "Header"}
// Fallback logic: if no header passed, show “Header”.

// Same for body and footer.

// 👉 Interview Explanation:
// Modal.jsx is a reusable child component.
// It doesn’t decide when to show/hide — parent does that.
// Its job is to display UI (header, body, footer) and communicate back to parent using onClose.
// This demonstrates props, reusability, and parent-child communication.



