

export default function Card(props){
 return(
    <div style={{
        backgroundColor: "yellow",
        margin: "10px",
        padding: "10px",
        border: "2px solid green",
        borderRadius: "20px",
        color: "black"
    }}>
 <h2>{props.title}</h2>
 <h3>{props.children}</h3>
    </div>
 )
}


// src/App.jsx

// import Card from "./components/Cards/Card";
// import ProfileCard from "./components/Cards/ProfileCard";

// function App() {
//   return (
//     <div style={{ padding: "20px", backgroundColor: "#f0f0f0" }}>
//       {/* 
//         🌟 Example 1: Using Card component directly
//         - Pass title via props
//         - Pass children as inner content
//       */}
//       <Card title="Welcome">  {/*  <h2>{props.title}</h2> */}
//         This is a simple reusable Card component.   {/*<h3>{props.children}</h3>*/}
//       </Card>

//       {/* 
//         🌟 Example 2: Nesting ProfileCard inside Card
//         - Reusability in action
//         - Card acts as a styled wrapper around ProfileCard
//       */}
//       <Card title="My Profile">
//         <ProfileCard />
//       </Card>
//     </div>
//   );
// }

// export default App;