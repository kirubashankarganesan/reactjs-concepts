import React, { useState } from "react";
import Productitem from "./Productitem";

const Shop = () => {
  let [product, setproduct] = useState({
    name: "vivo Y28 5G",
    price: 15000,
    description: "8GB RAM with 128GB ",
  });
  return (
    <>
      <h1>welcome to my shop</h1>
      <Productitem product={product} />
    </>
  );
};

export default Shop;
