import { useState } from "react";

function App() {
  // state: number that starts at 0
  const [count, setCount] = useState(0);

  // increment function
  const increase = () => {
    setCount(count + 1);
  };

  // decrement function
  const decrease = () => {
    setCount(count - 1);
  };


  const normal=()=>{
    setCount(5)
  }
  // reset function
  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>React Counter</h2>
      <h1>{count}</h1>
      <button onClick={decrease}>-</button>
      <button onClick={normal} style={{ margin: "0 10px" }}>
        Reset
      </button>
      <button onClick={increase}>+</button>
    </div>
  );
}

export default App;
