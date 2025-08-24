const users = [
    { id: 1, name: "Dev", role: "developer" , grade: "A"},
    { id: 2, name: "Devatha", role: "tester" , grade: "B+"},
    { id: 3, name: "Zaara", role: "designer" , grade: "A+"},
    { id: 4, name: "Ajay", role: "Ui/Ux" , grade: "B"},
    { id: 5, name: "Kajol", role: "tools-Ai" , grade: "C"},
    { id: 6, name: "Rambha", role: "LLM designer" , grade: "B+"},
]

export default function UserList(){
return(
<>
<div >
    <h2>User List</h2>
    {
    users.map((user) =>(

    <div key={user.id}  style={{
        backgroundColor: "white",
        width: "180px",
        height: "100px",
        
       
        
        padding: "5px 10px 40px 20px",
         margin: "20px",
         borderRadius: "20px",
         lineHeight: "15px"
    }}>      {/* A unique, stable identifier Helps React identify which items changed, are added, or removed */}
   {/* 	React gives a warning and may re-render items incorrectly */}

    <h3 style={{ color: "green" }}> <strong> Name :  </strong>{user.name}</h3>
    <p style={{ color: "black" }}> <strong> Role :  </strong>{user.role}</p>
    <p style={{ color: "Gray" }}> <strong> Grade : </strong> {user.grade}</p>
    </div>

    ))
    }
</div>
</>
);
}



// Here’s the curated summary for your **UserList** component:

// ---

// ### 🍼 Baby Summary

// 1. We have a list of users with name, role, and grade.
// 2. Each user is shown in a small box.
// 3. Name is green, role is black, grade is gray.
// 4. Every box has some padding, margin, and rounded corners.
// 5. React uses a **key** for each box so it knows which box belongs to which user.
// 6. Boxes are displayed one after another.
// 7. You can easily add more users to the list, and they will show automatically.

// ---

// ### 🎓 Professional Summary

// 1. Uses `map()` to dynamically render a list of users from an array of objects.
// 2. Each user’s `<div>` has a unique `key` (user.id) for stable rendering and reconciliation.
// 3. Inline CSS is applied for layout: `padding`, `margin`, `borderRadius`, and `lineHeight`.
// 4. `h3` and `p` tags display user attributes (`name`, `role`, `grade`) with color styling.
// 5. Functional component returns JSX for rendering in React.
// 6. Adding or removing users in the array automatically updates the UI.
// 7. Demonstrates **controlled list rendering**, **styling**, and **React key usage**.

// ---

// ### 📊 Final Preview Summary

// **UserList** is a **React component** that dynamically renders user data in styled boxes using `map()`. It ensures **stable rendering** via unique `key`s and shows a **simple visual hierarchy** for `name`, `role`, and `grade`. This pattern is fundamental for displaying **dynamic lists** in React applications.

// ---

// If you want, I can also make a **visual emoji-style layout diagram** for this list like we did for Tic Tac Toe so it’s **easy to explain in interviews**. Do you want me to do that next?

