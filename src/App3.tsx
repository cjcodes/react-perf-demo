import { useState } from "react";

function SubComponent() {
  console.log("Rendered SubComponent");
  return <button onClick={() => {}}>Another count button</button>;
}

/**
 * - memoization of SubComponent
 * - stability of function calls
 *   - pass in an anonymous function
 *   - pass in a defined function
 *   - callback
 */
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Hello, world!</h1>

      <div className="card">
        <button onClick={() => setCount((c) => c + 1)}>count is {count}</button>
      </div>

      <div className="card">
        <SubComponent />
      </div>
    </>
  );
}

export default App;
