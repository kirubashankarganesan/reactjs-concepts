import React, { useState } from "react";

// let num=100;

const counterApp = () => {
  let [count, setCount] = useState(0);

  console.log(count);

  function returnState() {
    console.log(100);
    // return 101;
  }
  // 1. Function Reference (Lazy Initialization) ✅
  // React calls the function ONLY ONCE during the initial render.
  const [sample, setSample] = useState(returnState);

  // 2. Arrow Function (Lazy Initialization) ✅
  // React executes the arrow function ONLY ONCE during the initial render.
  // const [sample, setSample] = useState(() => returnState());

  // 3. Function Call ❌
  // JavaScript executes the function on EVERY render.
  // React uses the value only on the first render and ignores it afterwards.
  // Avoid this if the function is expensive.
  // const [sample, setSample] = useState(returnState());

  function inc() {
    // num+=1;
    // console.log(num);
    // setCount(count+1);
    // setCount(count+1);
    // setCount(count+1);
    //  all the line will call couunt with initialize of 0 so that only 1 is updated
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
  }
  function dec() {
    // num-=1;
    // console.log(num);
    setCount((count) => count - 1);
    setCount((count) => count - 1);
    setCount((count) => count - 1);
  }

  return (
    <>
      {count}
      <button onClick={inc}>inc</button>
      <button onClick={dec}>dec</button>
      {sample}
    </>
  );
};

export default counterApp;
