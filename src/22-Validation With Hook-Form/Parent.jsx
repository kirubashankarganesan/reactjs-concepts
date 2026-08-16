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

// localStorage.setItem("cart",JSON.stringify([{id:1}]))
// to store the data in local storage
// we have to pass as json object

// let data =JSON.parse(localStorage.getItem("cart"));
// console.log(data);
// to get from server
// we have to convert to js array

// localStorage.removeItem("cart");
// to remove the data from web
  localStorage.setItem( "cart",JSON.stringify ([]) )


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
          <Route path="/wishlist" element={<WishList />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
};

export default Parent;
