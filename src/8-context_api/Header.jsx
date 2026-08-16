import React, { useContext } from "react";
import { userContext } from "./Parent";

const Header = () => {
  let {
    user: { uname },
  } = useContext(userContext);
  return (
    <>
      <header>
        <h1>todo list </h1>
        <p
          style={{
            backgroundColor: "black",
            color: "white",
            width: "30px",
            height: "30px",
            textAlign: "center",
            borderRadius: "50%",
          }}
        >
          {uname.slice(0, 1)}
        </p>
      </header>
    </>
  );
};

export default Header;
