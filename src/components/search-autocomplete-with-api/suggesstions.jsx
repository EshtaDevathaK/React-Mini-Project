export default function Suggestions({ data, handleClick }) {
  return (
    <ul>
      {data && data.length
        ? (
          // 🔹 Loop through the filtered user list
          data.map((item, index) => (
            <li 
              onClick={handleClick} // when clicked, send selected name back
              key={index}           // unique key for React list rendering
            >
              {item} {/* show the username text */}
            </li>
          ))
        )
        : null /* if no data, show nothing */
      }
    </ul>
  );
}

// ⚡So basically:

// data → list of filtered names from parent (SearchAutocomplete)

// map → creates <li> items dynamically

// onClick={handleClick} → triggers parent’s click handler to fill input box