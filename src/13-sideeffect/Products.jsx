import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
const Products = () => {
  let [count, setcount] = useState(0);
  let [count1, setcount1] = useState(0);
  useEffect(() => {
    console.log(" every render");
  });

  useEffect(() => {
    console.log("initial render");
  }, []);

  useEffect(() => {
    console.log("when dependency change count"+count);
  }, [count]);

  useEffect(() => {
    console.log("when dependency change for count1 "+count1);
  }, [count1]);

  // console.log("initial render");

  return (
    <>
      <h1>Products</h1>
      <Button
        variant="primary"
        onClick={() => {
          setcount(count + 1);
        }}
      >
        Primary
      </Button>
      <Button
        variant="primary"
        onClick={() => {
          setcount1(count1 + 1);
        }}
      >
        Primary2
      </Button>
      <br />
      <Link to="list">List</Link>
      <br />
      <Link to="details">Details</Link>
      <Outlet />
    </>
  );
};

export default Products;
