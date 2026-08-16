import React from "react";
import { Link, Outlet } from "react-router-dom";

const Products = () => {
  return (
    <>
      Products
      <Link to="details">Details</Link>
      <Link to="list">List</Link>
      <Outlet />    
    </>
  );
};

export default Products;
