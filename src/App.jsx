import { useState } from "react";

import "./App.css";
export default function App(){
  const [count, setCount] = useState(0);
  const [countToSet, setCountToSet] = useState(0);
  const incrementHandler = () => {
    setCount(count + 1);
  }
  return (
  <>
    <h1 style={{fontsize: '9px' }}> This is my first React App ^_^ </h1>
    <h1 style={{marginTop: '200px'}}> Counter is {count} </h1>
    <div className="card"> Count is {count} </div>
    <div>
      <button
      onClick={() => incrementHandler() }
      style={{ margin: '30px' }}> Increase </button>
      <button
      onClick={() => setCount((count) => Math.max(count-1, 0) )}
      style={{ margin: '0 30px' }}> Decrease </button>
      <button
      onClick={() => setCount((count) => 0) }
      style={{ margin: '0 30px' }}> Reset </button>
    </div>
    <div style={{ margin: '0 30px' }}>
      <input 
        style = {{
          width: '100px',
          border: '2px solid #000',
          margin: '0 5px',
          padding: '0.6em 0.5em',
        }}
        value={countToSet}
        onChange={(e) => {setCountToSet(Number(e.target.value))}}
        type="text"
      />
      <button
      style={{margin: '0 5px'}}
      onClick={() => {
        setCount(Number(countToSet));
        setCountToSet(0);
      }}
      > Set to {countToSet} </button>
    </div>
  </>
  );
}