import MenuList from "./menu-list";
import './styles.css'

export default function TreeView({ menus = [] }) {
  return (
    <div className="tree-view-container">
      <MenuList list={menus} />
    </div>
  );
}


// import TreeView  from './components/tree-view';
// import menus from "./components/tree-view/data";      // import menus
// function App() {
//   return (

// <TreeView menus={menus} />
//   );
// }

// export default App;