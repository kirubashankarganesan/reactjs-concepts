import React, { useReducer, useState } from "react";

const Parent = () => {
  // let [count, setcount] = useState(0);

  let COUNTER_ACTION = {
    INCREMENT: "increment",
    DECREMENT: "decrement",
    RESET: "reset",
  };

  // let reducer = (state, action) => {
  //   switch (action.type) {
  //     case "increment":
  //       return { ...state, count: state.count + 1 };

  //     case "decrement":
  //       return { ...state, count: state.count - 1 };

  //     case "reset":
  //       return { ...state, count: 0 };

  //     default:
  //       state;
  //   }
  // };
  let reducer = (state, action) => {
    switch (action.type) {
      case COUNTER_ACTION.INCREMENT:
        return { ...state, count: state.count + 1 };

      case COUNTER_ACTION.DECREMENT:
        return { ...state, count: state.count - 1 };

      case COUNTER_ACTION.RESET:
        return { ...state, count: 0 };

      default:
        state;
    }
  };

  let [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <>
      <h1>use reducer hook</h1>

      <button
        onClick={() => {
          dispatch({ type: COUNTER_ACTION.INCREMENT });
        }}
      >
        increment
      </button>
      <button
        onClick={() => {
          dispatch({ type: COUNTER_ACTION.DECREMENT });
        }}
      >
        decrement
      </button>

      <p>{state.count}</p>
      <button
        onClick={() => {
          dispatch({ type: COUNTER_ACTION.RESET });
        }}
      >
        reset
      </button>
    </>
  );
  // return (
  //   <>
  //     <h1>use reducer hook</h1>

  //     <button
  //       onClick={() => {
  //         dispatch({ type: "increment" });
  //       }}
  //     >
  //       increment
  //     </button>
  //     <button
  //       onClick={() => {
  //         dispatch({ type: "decrement" });
  //       }}
  //     >
  //       decrement
  //     </button>

  //     <p>{state.count}</p>
  //     <button
  //       onClick={() => {
  //         dispatch({ type: "reset" });
  //       }}
  //     >
  //       reset
  //     </button>
  //   </>
  // );
};

export default Parent;
