import React, { useState } from "react";

const Conditional_rendering = () => {
  let [count, setCount] = useState(0);

  const [data, setData] = useState("loading");

  function handleclick() {
    setCount((count) => count + 1);
  }

  let msg;
  let remaining = 10 - count;

  //   if else if
  if (count < 10) {
    msg = (
      <div>
        <h3>you clicked {count} times</h3>
        <p>still{remaining} more time to reach a 10% discount</p>
      </div>
    );
  } else if (count === 10) {
    msg = (
      <div>
        <h3>you clicked {count} times</h3>
        <p>you unlocked 10% discount</p>
      </div>
    );
  } else if (count < 20) {
    msg = (
      <div>
        <h3>you clicked {count} times</h3>
        <p>you are on the way to get 20% discount</p>
      </div>
    );
  } else {
    msg = (
      <div>
        <h3>you clicked {count} times</h3>
        <p>you reached the top rewards! you are click master</p>
      </div>
    );
  }

  function loading() {
    return <h6>loading</h6>;
  }
  function success() {
    return <h6>success</h6>;
  }
  function error() {
    return <h6>error</h6>;
  }

  //   switch case
  let display = () => {
    switch (data) {
      case "loading":
        return <loading />;
        break;
      case "success":
        return <success />;
        break;
      case "error":
        return <error />;
        break;
    }
  };

  return (
    <>
      <h1>click to unlock {count}</h1>
      <button onClick={handleclick}>click me</button>
      {msg}
      {data}
      {/* Ternary  */}
      {/* {count >= 10 ? (
        <p>you unlocked 10% discount</p>
      ) : (
        <p>click 10 times to unlock </p>
      )} */}

      {/* logical AND */}
      {count >= 20 && <p>you click 20 times </p>}
    </>
  );
};

export default Conditional_rendering;
