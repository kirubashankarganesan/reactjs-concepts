import React from "react";
import { userContext } from "./Parent";
const Footer = () => {
  let date = new Date();
  return (
    <>
      <h1>Footer</h1>
      <userContext.Consumer>
        {({ user }) => {
          return (
            <h1>
              {user.uname}-{date.getFullYear()}
            </h1>
          );
        }}
      </userContext.Consumer>
    </>
  );
};

export default Footer;
