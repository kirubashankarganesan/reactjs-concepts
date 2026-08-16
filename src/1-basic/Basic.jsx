import React from "react";

const Basic = () => {
  let name = "kiruba";
  let islogged = true;
  return (
    <>
      <h1>React js</h1>
      <label htmlFor="user">Username:</label>
      <input type="text" />
      <p>{name}</p>
      {islogged && <p>hi </p>}
    </>
  );
};

export default Basic;
