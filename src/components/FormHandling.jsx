import { useState } from "react";

export default function FormHandling() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);


    const handleSubmit = (e) => {

        e.preventDefault();
        if (name.trim() === '') {
            setError('Name cannot be Empty');
            setSuccess(false);
            return;
        }
        if (!email.includes("@")) {
            setError("Email is Not Valid");
            setSuccess(false);
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Enter gmail.com");
            setSuccess(false);
            return;
        }
        console.log("Form submitted ", name, email);
        setError('');
        setSuccess(true);
        setEmail('');
        setName('');
    }

    return (
        <>
            <form onSubmit={handleSubmit}>                                     {/*  (e)=> setName() understand that state needs the Typing value without this we won't be able to type */}
                <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} /> <br />
                <input type="text" placeholder="Enter your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button> Submit </button>
                {error && <p style={{ color: "red" }}>{error}</p>}
                {success && <p style={{ color: "green" }}>This is Successful!!</p>}
            </form>
        </>
    );
}



// import FormHandling from './components/FormHandling.jsx';
// function App() {
//   return (
//     <FormHandling />
//   );
// }

// export default App;




// Here’s the concise summary for your **FormHandling** component:

// ---

// ### 🍼 Baby Summary

// 1. Type your name and email in the boxes.
// 2. If name is empty → red error shows.
// 3. If email has no "@" → red error shows.
// 4. If email is not proper format → red error shows.
// 5. Click Submit → if all okay → green success message.
// 6. Inputs get cleared after successful submission.
// 7. You can type again and submit multiple times.

// ---

// ### 🎓 Professional Summary

// 1. Uses `useState` to manage form fields (`name`, `email`) and UI state (`error`, `success`).
// 2. `handleSubmit` prevents default form reload (`e.preventDefault()`) and validates inputs sequentially.
// 3. Validates name for emptiness, email for basic structure (`@`) and regex pattern for proper format.
// 4. Sets `error` state for invalid input, `success` state for valid submission.
// 5. Logs submitted values in console for debugging.
// 6. Controlled components: `value` bound to state and `onChange` updates state in real-time.
// 7. Post-success, clears input fields and allows repeated submissions.

// ---

// ### 📊 Final Preview Summary

// **FormHandling** is a **controlled React form** with **real-time input validation**, providing **user feedback** via `error` and `success` states. It demonstrates **React state management**, **input handling**, and **basic validation logic** — all essential for user-friendly forms in real-world applications.

// ---

// If you want, I can also create a **visual arrow-style flowchart** for this form logic like I did for Tic Tac Toe and ThemeContext, so it’s **easy to explain in an interview**. Do you want me to do that next?
