import React, {useState} from 'react';

export default function Counter(){

    const [count, setCount] = useState(0);

    const  increment = () => setCount( count + 1 );
    const  decrement = () => {
        if(count > 0) setCount(count - 1);
        else return;
    }
    const reset = () => setCount(0);
    

    return(
        <>
        <div>
            <button style={{ padding: "20px", margin: "20px", backgroundColor: "yellow", color: "black", display: "block" }}>Count {count}</button>
            <button style={{ padding: "20px", margin: "20px", backgroundColor: "black", color: "yellow" }} onClick={increment}>Increment + </button>

            <button style={{ padding: "20px", 
                margin: "20px", 
                backgroundColor: count === 0 ? "gray" : "black", 
                color: "yellow", 
                cursor: count === 0 ? "not-allowed" : "pointer",
                border: count === 0 ? "gray" : "black"  }} onClick={decrement}>Decrement - </button>
            <button style={{ padding: "20px", margin: "20px", backgroundColor: "black", color: "yellow" }} onClick={reset}>Reset + </button>
        </div>
        </>
    );
}

// | Question                         | What You Should Say                                          |
// | -------------------------------- | ------------------------------------------------------------ |
// | What is `useState`?              | A hook to manage state in functional components              |
// | How does `setCount()` work?      | It updates the `count` and causes the component to re-render |
// | What happens when state changes? | React re-renders the component to reflect the new state      |
// | Can I update state directly?     | ❌ No. Always use `setCount()` — state must be immutable     |





// Nice 🎯 This is your **Counter** React component.
// I’ll now give you the 3-part explanation format we agreed on:

// ---

// ## 🍼 Baby Summary

// * `useState(0)` starts the counter at **0**.
// * `increment` makes the number go **up by 1**.
// * `decrement` makes it go **down by 1**, but only if it’s above 0 (so it never goes negative).
// * `reset` brings the number back to **0**.
// * Buttons show the number and let you control it.
// * If number is 0, the **decrement button is gray and disabled-like**.

// ---

// ## 🎓 Professional Summary

// * This component uses the **React `useState` hook** to manage a local `count` state.
// * `setCount` updates the state and triggers a **re-render** to display the new count.
// * Event handlers (`increment`, `decrement`, `reset`) are defined as closures, bound to the component scope.
// * Defensive programming is applied in `decrement` (prevents negative values).
// * Inline conditional styling is applied to the decrement button for UX clarity:

//   * Disabled-like gray background, `not-allowed` cursor, and gray border when `count === 0`.
// * Core React principle: **state is immutable** and updated only through `setCount()`.

// ---

// ## 📊 Final Preview Summary

// ➡️ On screen, you see **a yellow count display button** and three black buttons:
// **Increment +, Decrement -, Reset +**. The counter goes up, down (not below 0), or resets.

// ---

// Would you like me to also create a **visual flowchart (boxes + arrows)** showing how `state → setCount → re-render → UI update` flows in this Counter?
