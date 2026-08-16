import React from "react";
import styled from "styled-components";
import "./styled.css";

// to install the package  --->  npm install styled-components
let user = "kiruba";

let headingstyle = {
  backgroundColor: "red",
  color: "white",
  boxShadow: "10px 10px 5px black",
};

let Button = styled.button`
  background-color: blue;
  color: white;
  width: 100px;
  height: 50px;
`;

let NewButton = styled(Button)`
  background-color: red;
  box-shadow: 10px 10px 10px black;
`;

function printsomething(e) {
  // console.log(e);
  // tell all about that event
  // console.log(e.target);
  // <button class="sc-bdvvNz hsnSGM">click me</button>
  console.log(e.target.innerText);
  // click me
  console.log("hello");
  user = "ksg";
  console.log(user);
}

function printsomething1(e) {
  console.log(e);
  console.log(e.target);
  console.log(e.target.innerText);

  console.log("hello");
  user = "ks";
  console.log(user);
}
const Styled_content = () => {
  return (
    <main className="main">
      <h1>main content - {user}</h1>
      <Button onClick={printsomething}>click me</Button>
      <NewButton
        onClick={(e) => {
          printsomething1(e);
        }}
      >
        duplicate
      </NewButton>
    </main>
  );
};

export default Styled_content;
