import React from "react";

const Content_style = () => {
  // let headstyle={
  //   backgroundColor:"red",
  //   color:"white",
  //   boxShadow:"10px 10px 5px black"
  // }
  return (
    <main>
      {/* inline */}
      <h1 style={{ backgroundColor: "red", color: "blue" }}>Main Content</h1>
      {/* internal */}
      {/* <h1 style={headstyle}>Main Content</h1> */}
    </main>
  );
};

export default Content_style;
