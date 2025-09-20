import React, { useRef, useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const inputRef = useRef(null);

  console.log("Rendering App component");

  return (
    <div>
      <h1>Count: {count}</h1>
      <input type="text" ref={inputRef} />
      <button
        onClick={() => {
          setCount(count + 1);
          console.log("Clicked add", count);
        }}
      >
        add
      </button>
      <button
        onClick={() => {
          setCount(count - 1);
          console.log("Clicked remove", count);
        }}
      >
        remove
      </button>
    </div>
  );
};

export default App;
