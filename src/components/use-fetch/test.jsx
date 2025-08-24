import useFetch from "."; 
// 🎤 Import our custom hook from the current folder index.
// 🍼 Bring in the helper that fetches data.

export default function UseFetchHookTest() { 
// 🎤 This is a component used only to test our custom hook.
// 🍼 A small demo box 📦 to check if our fetch helper works.

  const { data, error, pending } = useFetch(
    "https://dummyjson.com/products",
    {}
  ); 
  // 🎤 Destructure return values from useFetch (data, error, loading state).
  // 🎤 Pass the API URL + empty options object.
  // 🍼 Ask the helper: "Go to this link 🔗 and bring me products".

  return (
    <div>
      <h1>Use Fetch Hook</h1> 
      {/* 🎤 Heading of our test component. 🍼 Just a title. */}

      {pending ? <h3>Pending ! Please wait</h3> : null} 
      {/* 🎤 If pending=true, show loading message. 
          🍼 If still waiting ⏳, tell user "please wait". */}

      {error ? <h3>{error}</h3> : null} 
      {/* 🎤 If error exists, display it. 
          🍼 If broken ❌, show reason. */}

      {data && data.products && data.products.length
        ? data.products.map((productItem) => (
            <p key={productItem.key}>{productItem.title}</p>
          ))
        : null} 
        
      {/* 🎤 Guard check:
            - Ensure "data" exists
            - Ensure "data.products" exists
            - Ensure length > 0
          Then map over products and render their titles.
          ❗ BUG NOTE: productItem.key does not exist in dummyjson products. 
          Should use productItem.id instead. 

          🍼 If data has products, list each product name. 
          But here, "key" is wrong — need to use "id". */}
    </div>
  );
}


// 🎯 Final Core Logic Summary
// 🍼 Baby summary

// This is a tester component to see if our fetch helper works.

// It shows three things: ⏳ loading, ❌ error, and ✅ product list.

// Right now, it tries to show products but uses a wrong key (key instead of id).

// 🎤 Professional summary

// UseFetchHookTest demonstrates how to consume the custom useFetch hook by destructuring { data, error, pending }.

// It conditionally renders based on state, ensuring a clear user feedback loop (loading → success/error).

// The mapping logic is correct structurally but contains a key prop bug, since the API returns id not key. Using productItem.id would fix the React warning and ensure stable list rendering.