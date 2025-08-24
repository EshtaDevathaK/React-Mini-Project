import { useEffect, useState } from "react";
import Suggestions from "./suggesstions";

export default function SearchAutocomplete() {
  // 🔹 States to manage different parts of the logic
  const [loading, setLoading] = useState(false);        // shows "Loading..." when API is fetching
  const [users, setUsers] = useState([]);               // will store all usernames from API
  const [error, setError] = useState(null);             // to catch any API errors
  const [searchParam, setSearchParam] = useState("");   // text typed inside input box
  const [showDropdown, setShowDropdown] = useState(false); // controls dropdown visibility
  const [filteredUsers, setFilteredUsers] = useState([]); // only matching users after filtering

  // 🔹 When user types in input box
  // Handled Later By = <input  onChange={handleChange} />
  function handleChange(event) {
    const query = event.target.value.toLowerCase(); // take input text and convert to lowercase
    setSearchParam(query); // update input value in state


    //     item.toLowerCase().indexOf(query) > -1
    // item.toLowerCase() → turns "John" → "john".

    // query is your typed text (from keystrokes). Example: "jo".

    // .indexOf(query) looks for "jo" inside "john".

    // If found → returns the position (e.g., 0 because "jo" starts at the 0th index).

    // If not found → returns -1.

    // 👉 That’s why they check > -1.

    // If result is ≥ 0 → keep this item in the filtered list.

    // If result is -1 → skip it.


    if (query.length > 1) { // only search when 2 or more characters typed
      const filteredData =
        users && users.length
          //                            -1 if not found. Give any value j or jo starts with 0 and more index position decreases 0 considered to be not found | -1 cause its empty- of length”
          ? users.filter((item) => item.toLowerCase().indexOf(query) > -1) // filter users containing query
          : [];
      setFilteredUsers(filteredData); // update list of suggestions
      setShowDropdown(true); // show dropdown
    } else {
      setShowDropdown(false); // hide dropdown if less than 2 letters
    }
  }







  // 🔹 When user clicks on one suggestion
  function handleClick(event) {
    setShowDropdown(false);              // close dropdown
    setSearchParam(event.target.innerText); // put clicked name inside input
    setFilteredUsers([]);                // clear filtered list
  }

  // 🔹 Fetch users from API
  async function fetchListOfUsers() {
    try {
      setLoading(true); // start loading
      const response = await fetch("https://dummyjson.com/users"); // API call
      const data = await response.json();

      if (data && data.users && data.users.length) {
        // map through users and store only their first names
        setUsers(data.users.map((userItem) => userItem.firstName));
        setLoading(false); // stop loading
        setError(null);    // clear error
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      setError(error); // set error if API fails
    }
  }

  // 🔹 useEffect runs only once on mount to call API
//one fetch pulls the entire dataset (say all users from DummyJSON).
// After that, the data is sitting safely in your state (users).
// When you type, React just filters that existing array → no network call, no re-fetch.
// The filter runs on re-render (triggered by typing → query changes), so results update instantly without hitting the API again.
  useEffect(() => {
    fetchListOfUsers();
  }, []);

  // 🔹 Debugging purpose (to see states in console)
  console.log(users, filteredUsers);

  return (
    <div className="search-autocomplete-container">
      {loading ? (
        <h1>Loading Data ! Please wait</h1>
      ) : (
        // input field for searching
        <input
          value={searchParam}
          name="search-users"
          placeholder="Search Users here..."
          onChange={handleChange}
        />
      )}

      {/* show suggestions only if dropdown state is true */}
      {showDropdown && (
        // It passes the filtered search results as a prop to the Suggestions component. ✅
        <Suggestions handleClick={handleClick} data={filteredUsers} />
      )}
    </div>
  );
}



// 🍼 Baby 7 Points (easy like small child)

// We bring names from internet (API) and keep them in a box called users.

// We also keep other small boxes: loading box, error box, search text box, dropdown box, and filtered names box.

// When you type in the search box, it looks at users and finds matching names.

// If your word is too short (1 letter), it hides the list.

// If your word matches, it shows those names in a list.

// If you click a name, that name jumps into the input box.

// The little helper file (Suggestions) just shows the list of names and gives back the click to the big file.




// 🎤 Interview 7 Points (professional talk)

// The architecture follows container + presentational pattern: SearchAutocomplete handles logic/state, while Suggestions only handles UI.

// Data flow is unidirectional: API data → users → filtered → passed to child → click event returned.

// The component uses controlled input (value={searchParam}) ensuring React fully manages form state.

// Filtering logic leverages case-insensitive search with .toLowerCase() and .indexOf().

// The dropdown is conditionally rendered with showDropdown flag, improving UX and avoiding unnecessary DOM nodes.

// The Suggestions child maps over results, uses unique keys, and delegates click events back to parent via props.

// The use of useEffect for initial API call ensures the fetch happens only once (on mount), with proper error and loading state management.