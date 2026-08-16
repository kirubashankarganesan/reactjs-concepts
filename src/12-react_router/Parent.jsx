import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import SignUp from "./SignUp";
import TodoApp from "./TodoApp";
import Products from "./Products";
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";
const Parent = () => {
  let newuser = "kiruba";
  return (
    <>
      <Router>
        <ol>
          <li>
            <a href="/">home</a>
          </li>
          <li>
            <a href="/products">products</a>
            {/* anchor tag is used to go to the page in which the page is reload whenever we click the link */}
          </li>
          <li>
            <Link to={`/login/${newuser}`}>Login</Link>
            {/* it is an api provided by react and it is goes to the path without refreshing the web page */}
          </li>
          <li>
            <Link to="/sign-up">sign</Link>
          </li>
          <li>
            <Link to="/todo">todo</Link>
          </li>
        </ol>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />}>
            <Route index element={<ProductList />} />
            <Route path="list" element={<ProductList />} />
            <Route path="details" element={<ProductDetails />} />
          </Route>
          <Route path="/Login/:newuser" element={<Login />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/todo" element={<TodoApp />} />
        </Routes>
      </Router>
    </>
  );
};

export default Parent;
