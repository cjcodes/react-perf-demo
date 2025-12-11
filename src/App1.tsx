import { useForceRerender } from "./lib/force-rerender";
import { useState } from "react";

/**
 * - force a rerender, see what happens
 */
function App() {
  const [count, setCount] = useState(0);

  console.log(`Rendering App with ${count}`);

  return (
    <>
      <h1>Hello, world!</h1>
      <div className="card">
        <button
          onClick={() => {
            setCount((count) => count + 1);
            setCount((count) => count + 1);
          }}
        >
          count is {count}
        </button>
      </div>
    </>
  );
}

export default App;
