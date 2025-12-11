// import { useForceRerender } from "./lib/force-rerender";

import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  console.log(`Rendering App with ${count}`);

  return (
    <>
      <h1>Hello, world!</h1>
      <div className="card">
        <button
          onClick={() => {
            setCount((c) => c + 1);
            setCount((c) => c + 1);
          }}
        >
          count is {count}
        </button>
      </div>
    </>
  );
}

export default App;
