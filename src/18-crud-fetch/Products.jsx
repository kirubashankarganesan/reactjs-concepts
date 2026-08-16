import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
const Products = () => {
  return (
    <>
      <Outlet />
    </>
  );
};

export default Products;
