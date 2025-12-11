// import { useForceRerender } from "./lib/force-rerender";

/**
 * - force a rerender, see what happens
 */
function App() {
  let count = 0;

  console.log(`Rendering App with ${count}`);

  return (
    <>
      <h1>Hello, world!</h1>
      <div className="card">
        <button onClick={() => console.log(++count)}>count is {count}</button>
      </div>
    </>
  );
}

export default App;
