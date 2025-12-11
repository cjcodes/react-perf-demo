import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import data from "./lib/data.json";
import {
  type Dispatch,
  type SetStateAction,
  memo,
  useMemo,
  useState,
} from "react";

interface DataValue {
  t: number;
  value: number;
}

const Chart = memo(function Chart({ data }: { data: DataValue[] }) {
  console.log("Rendered Chart");

  return (
    <AreaChart
      style={{
        width: "50%",
        height: "480px",
        display: "inline-block",
      }}
      responsive
      data={data}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="t" />
      <YAxis />
      <Area type="monotone" dataKey="value" stroke="#8884d8" />
    </AreaChart>
  );
});

interface FilterProps {
  options: DataValue[];
  setValue: Dispatch<SetStateAction<number>>;
  value: number;
}
function Filter({ options, setValue, value }: FilterProps) {
  return (
    <select onChange={(v) => setValue(parseInt(v.target.value))}>
      {options.map((e) => (
        <option key={e.t} value={e.t} selected={value === e.t}>
          {new Date(e.t).toISOString()}
        </option>
      ))}
    </select>
  );
}

function App() {
  const [count, setCount] = useState(0);

  const [start, setStart] = useState(data[0].t);
  const [end, setEnd] = useState(data[data.length - 1].t);

  const filterOptions = data.filter((_, i) => i % 20 == 0);
  const filteredData = data.filter((e) => e.t >= start && e.t <= end);

  return (
    <>
      <div className="card">
        <Filter options={filterOptions} setValue={setStart} value={start} />
        {" - "}
        <Filter options={filterOptions} setValue={setEnd} value={end} />
      </div>

      <div className="card">
        <p>
          Change the filter above, then mash the count button fast to see the
          bug.
        </p>
      </div>

      <div className="card">
        <button onClick={() => setCount((c) => c + 1)}>Count is {count}</button>
      </div>

      <div className="card">
        <Chart data={filteredData} />
        <Chart data={filteredData} />
        <Chart data={filteredData} />
        <Chart data={filteredData} />
      </div>
    </>
  );
}

export default App;
