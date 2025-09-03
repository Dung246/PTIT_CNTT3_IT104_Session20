import React, { useState, useEffect } from "react";

function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(" Timer started");
    const intervalId = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
      console.log(" Timer stopped (component unmounted)");
    };
  }, []); 

  return (
    <div>
      <h2> Timer: {count}</h2>
    </div>
  );
}

export default Timer;
