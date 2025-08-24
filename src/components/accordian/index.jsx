// 👉 Accordion component
// 👉 Handles two modes: single selection OR multiple selection
// 👉 Uses useState for managing open/close state

import { useState } from "react"; // React hook for state management
import data from "./data"; // importing the FAQ data
import "./styles.css"; // importing styles for accordion

export default function Accordian() {
  //tracks - id - currently open -single selection
  const [selected, setSelected] = useState(null);

  // enableMultiSelection: true → allows many open, false → only one open
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);

  // multiple: array to hold all open ids in multi-selection mode
  const [multiple, setMultiple] = useState([]);

  // 👉 Function for single-selection mode
  function handleSingleSelection(getCurrentId) {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  }
  // 👉 Function for multi-selection mode
  function handleMultiSelection(getCurrentId) {
    let cpyMutiple = [...multiple];
    const findIndexOfCurrentId = cpyMutiple.indexOf(getCurrentId);
    if (findIndexOfCurrentId === -1) cpyMutiple.push(getCurrentId);
    else cpyMutiple.splice(findIndexOfCurrentId, 1);

    // Update state
    setMultiple(cpyMutiple);
  }
  // 🟢 Case 1: Single Selection Mode (enableMultiSelection = false)

  // Click Q2

  // selected = 2

  // Condition: selected === dataItem.id → true only for Q2

  // ✅ Q2 answer is shown, all others hidden.

  // Click Q3

  // selected = 3

  // Condition true only for Q3 now

  // ✅ Q3 answer is shown, Q2 closes automatically.

  // Click Q3 again

  // selected = 3 already, so toggle → set to null

  // Condition fails for all items

  // ✅ No answers are shown.

  // 🟢 Case 2: Multi Selection Mode (enableMultiSelection = true)

  // Click Q2

  // multiple = [2]

  // Condition: multiple.indexOf(2) !== -1 → true for Q2

  // ✅ Q2 answer is shown.

  // Click Q3

  // multiple = [2, 3]

  // Condition true for Q2 and Q3

  // ✅ Q2 and Q3 answers are both shown.

  // Click Q2 again

  // Removes 2 from array → multiple = [3]

  // Condition true only for Q3

  // ✅ Q3 answer is shown, Q2 closes.

  // Click Q4

  // multiple = [3, 4]

  // ✅ Q3 and Q4 answers are shown.
  return (
    <div className="acc-wrapper">
      {/* 👉 Button toggles between single and multi selection */}
      <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>
        Enable Multi Selection
      </button>

      <div className="accordian">
        {/* 👉 Extracted data from data.js */}
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="item" key={dataItem.id}>
              {/* ❓ Why do we write key={dataItem.id} in .map()?

In React, whenever you loop over a list (data.map(...)), React must know which item is which between re-renders.

If you don’t give a key, React might get confused when items change, add, or remove — it could reuse the wrong DOM element, causing bugs, flickering, or wrong state preserved.

So key is like a name tag that tells React:
👉 “This element belongs to this specific data item.” */}
              {/* 👉 Title (question) row */}
              <div
                // By flipping the Toggle mode state changes
                // Dynamic -chaning state
                onClick={
                  enableMultiSelection
                    ? () => handleMultiSelection(dataItem.id) // multi mode
                    : () => handleSingleSelection(dataItem.id) // single mode
                }
                className="title"
              >
                {/* Static QUestion One by One */}
                <h3>{dataItem.question}</h3>
                <span>+</span>
              </div>

              {/* 👉 Conditional rendering for answer */}
              {enableMultiSelection       // Multi-mode check
                ? multiple.indexOf(dataItem.id) !== -1 && (  //  !== -1 mean by in multi selection mode only remove repeated clicked Questions
                  <div className="acc-content">{dataItem.answer}</div>
                )
                //    👉 Means: "If this question’s ID is inside the multiple array → show its answer."

                //      Example clicks:

                //  Click Q2 → multiple = [2] → ✅ Answer of Q2 shows (because 2 ∈ array).

                //  Click Q3 → multiple = [2,3] → ✅ Answers of Q2 and Q3 show.

                //  Click Q2 again → multiple = [3] → ✅ Only Q3 shows (Q2 removed).

                //  Click Q4 → multiple = [3,4] → ✅ Answers of Q3 and Q4 show.

                : selected === dataItem.id && ( // single mode check
                  <div className="acc-content">{dataItem.answer}</div>
                )}

              {/* Click Q2 → selected = 2 → ✅ Only Q2 answer shows.

Click Q3 → selected = 3 → ✅ Only Q3 answer shows (Q2 closes).

Click Q3 again → selected = null → ❌ No answers show.

Click Q4 → selected = 4 → ✅ Only Q4 answer shows. */}
            </div>
          ))
        ) : (
          // 👉 fallback if no data found
          <div>No data found !</div>
        )}


        {/* 1. Main condition → enableMultiSelection

If true → go inside multi-mode logic.

If false → go inside single-mode logic.

If no data at all → fallback "No data found!". */}
      </div>
    </div>
  );
}



// src/App.jsx
// import Accordian from "./components/accordion/index.jsx";

// function App() {
//   return (
//     <div>
//       <h1 style={{ textAlign: "center" }}>React Accordion Demo</h1>
//       <Accordian />
//     </div>
//   );
// }

// export default App;



// MY TASK FROM THIS BUILD A SINGLE TASK OPENER USING ACCORDIAN



