import { memo, useCallback, useState } from "react";

const SubComponent = memo(function SubComponent({ click }) {
  console.log("Rendered SubComponent");
  return <button onClick={click}>Another button</button>;
});

/**
 * - memoization of SubComponent
 * - stability of function calls
 *   - pass in an anonymous function
 *   - pass in a defined function
 *   - callback
 */
function App() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
  }, [setCount]);

  return (
    <>
      <h1>Hello, world!</h1>

      <div className="card">
        <button onClick={increment}>count is {count}</button>
      </div>

      <div className="card">
        <SubComponent click={increment} />
      </div>
    </>
  );
}

export default App;
