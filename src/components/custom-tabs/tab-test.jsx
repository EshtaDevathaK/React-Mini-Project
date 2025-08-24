import Tabs from "./tabs"; // Importing the child component (Tabs)
import './tabs.css'; // Importing CSS for styling

// A small component used inside Tab 3
function RandomComponent() {
  return <h1>Some random content</h1>; // Simple text display
}

// Main testing component
export default function TabTest() {
  // Defining all the tabs and their content
  const tabs = [
    {
      label: "Tab 1", // Tab title
      content: <div>This is content for Tab 1</div>, // Content when clicked
    },
    {
      label: "Tab 2",
      content: <span><h2>This is content for Tab 2</h2></span>, // Another tab
    },
    {
      label: "Tab 3",
      content: <RandomComponent />, // Shows content from another component
    },
  ];

  // Function to handle whenever a tab changes
  function handleChange(currentTabIndex) {
    console.log(currentTabIndex); // Just logs which tab index is clicked
  }

  // Rendering the Tabs component and passing props
  return <Tabs tabsContent={tabs} onChange={handleChange} />;
}

// 1. tabsContent

// What it is: An array passed from the parent (e.g., TabTest).

// Role: Provides the data for tabs → label (heading text) + content (what shows inside when clicked).

// Without it: The component won’t know how many tabs to render or what to display.
// [
//   { label: "Tab 1", content: "This is Tab 1 content" },
//   { label: "Tab 2", content: "This is Tab 2 content" }
// ]



// 2. onChange

// What it is: A function passed down from the parent.

// Role: Lets the parent react when a tab changes.

// Why useful: Parent can log, fetch new data, or update other UI when user switches tabs.
{/* <Tabs 
  tabsContent={tabsData} 
  onChange={(index) => console.log("User clicked Tab:", index)} 
/> */}






// import TabTest from './components/custom-tabs/tab-test'; 
// function App() { 
// return ( 
// <TabTest /> 
// );
// }
// export default App;