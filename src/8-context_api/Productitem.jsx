import React from "react";
import Productdetail from "./Productdetail";

const Productitem = ({ product }) => {
  return (
    <>
      <h1>Displaying product</h1>
      <p>{product.name}</p>
      <p>{product.price}</p>
      <p>{product.description}</p>
      {/* props drilling  */}
      {/* parent-- > child-- > grandchild */}
      <Productdetail
      // deepname={product.name}
      // deepprice={product.price}
      // deepdescription={product.description}
      />
    </>
  );
};

export default Productitem;
