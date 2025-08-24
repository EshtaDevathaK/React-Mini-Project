

export default function ProfileCard(){
    return (
        <>
      <div style={{
        backgroundColor: "white",
        padding: "25px",
        borderRadius: "20px",
        width: "300px",
        height: "150px" 
      }}>
        {/* height: "150px" ABove is the reason for holding the Button */}

        <h1 style={{color: "black", fontWeight: "10px", fontSize: "20px"}}> Eshta Devatha </h1>
        <p  style={{color: "black" , fontStyle: "italic"}}>I am a Frontend Developer at Pi-xcel's</p>
        <button style={{
            backgroundColor: "green",
            border: "none",
            width: "200px",
            height: "40px",
            color: "white",
            hover: ""
        }}> Say Hello !! to Me </button>
      </div>
        </>
    );
}



// Excellent question. In an interview, when you're given a JSX-based challenge like the **Profile Card**, the recruiter isn't just looking for "can you write it" — they want to hear **how well you understand JSX and rendering concepts behind it**.

// ---

// ## 🎯 Here's what the recruiter expects you to explain (clearly & confidently):

// ### ✅ 1. **JSX is not HTML**

// > “Though it looks like HTML, JSX is actually JavaScript. It gets compiled into `React.createElement()` calls which React uses to build the virtual DOM.”

// ---

// ### ✅ 2. **Why you used inline styles**

// > “I used inline styles here for quick styling without external CSS. In JSX, styles are passed as JavaScript objects using camelCase.”

// ---

// ### ✅ 3. **Why use Fragments (`<> </>`)**

// > “React components must return a single parent element. I used a Fragment to wrap everything without adding extra `div`s to the DOM.”

// ---

// ### ✅ 4. **Rendering Explanation**

// > “React renders this JSX into the actual DOM using `ReactDOM.createRoot(...).render(...)`, updating the UI efficiently through its virtual DOM diffing.”

// ---

// ### ✅ 5. **Bonus (Optional): Why it’s split into a Component**

// > “I structured it as a component (`App`) because React apps are made of reusable components, and this is easier to manage or pass props later.”

// ---

// ## 🧠 Sample 20-sec Answer for Recruiters:

// > “This is a simple JSX-based component using inline styles. JSX allows me to write UI like HTML, but under the hood, it's JavaScript compiled to `React.createElement`. I used a Fragment to group elements without adding extra DOM nodes, and React renders this efficiently using its virtual DOM system. Inline styling here keeps it quick and readable, ideal for small or dynamic elements.”

// ---

// That’s exactly what they expect. Not too deep — just clear, confident, practical understanding.
// Would you like me to simulate an interview follow-up question based on your answer to this JSX challenge?
