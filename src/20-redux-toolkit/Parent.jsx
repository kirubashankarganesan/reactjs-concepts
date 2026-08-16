import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import SignUp from "./SignUp";
import Products from "./Products";
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";
import NavBar from "./NavBar";
import NotFound from "./NotFound";
import NewProduct from "./NewProduct";
import UpdateProduct from "./UpdateProduct";
import WishList from "./WishList";
const Parent = () => {
  let user = "kiruba";
  return (
    // redux is developed by mark erikson 
    //  redux toolkit is used to reduce theline in redux 
    <>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />}>
            <Route index element={<ProductList />} />
            <Route path="list" element={<ProductList />} />
            <Route path="details" element={<ProductDetails />} />
          </Route>
          <Route path="/Login/:newuser" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/newproduct" element={<NewProduct />} />
          <Route path="/update/:id" element={<UpdateProduct />} />
           <Route path="/wishlist" element={<WishList/>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
};

export default Parent;
