import { memo, useCallback, useState } from "react";

const SubComponent = memo(function SubComponent({ onClick }) {
  console.log("Rendered SubComponent");
  return <button onClick={onClick}>Another count button</button>;
});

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
        <SubComponent onClick={increment} />
      </div>
    </>
  );
}

export default App;
