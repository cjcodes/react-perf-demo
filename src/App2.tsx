import { useMemo, useState } from "react";

/**
 * - memo vs computation
 * - example of use with
 */
function App() {
  const [count, setCount] = useState(0);

  // overkill??!!
  // const tenX = useMemo(() => count * 10, [count]);

  const tenX = count * 10;

  return (
    <>
      <h1>Hello, world!</h1>
      <div className="card">
        <button onClick={() => setCount((c) => c + 1)}>count is {count}</button>
      </div>
      <h3>10x the value is {tenX}</h3>
    </>
  );
}

export default App;
