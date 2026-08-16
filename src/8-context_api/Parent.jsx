import React, { createContext, useState } from "react";
import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";
import Productdetail from "./Productdetail";
import Shop from "./Shop";

export const userContext = createContext();
const Parent = () => {
  let [user, setuser] = useState({
    uname: "kiruba",
    age: 20,
    email: "abc@gmail.com",
  });
  // console.log(userContext);

  return (
    <>
      <userContext.Provider value={{ user }}>
        <Header />
        <Content />
        <Footer />
        <Shop />
        <Productdetail />
      </userContext.Provider>
    </>
  );
};

export default Parent;
