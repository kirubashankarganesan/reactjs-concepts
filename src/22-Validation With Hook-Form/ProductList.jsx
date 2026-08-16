import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { LifeLine } from "react-loading-indicators";

import useFetch from "./custom-hook/useFetch";

import { TiShoppingCart } from "react-icons/ti";
import { CiEdit } from "react-icons/ci";
import { MdOutlineDeleteOutline } from "react-icons/md";

import { useNavigate } from "react-router-dom";

import axios from "axios";
import Swal from "sweetalert2";

import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./store/cartSlice";

const ProductList = () => {
  let navigate = useNavigate();

  let { products, error, isloading, setProducts } = useFetch(
    "http://localhost:4000/products"
  );

  // Delete product
  let handleDelete = (id) => {
    console.log("ID:", id);

    axios
      .delete(`http://localhost:4000/products/${id}`)
      .then(() => {
        Swal.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes, delete it!",
        }).then((result) => {
          if (result.isConfirmed) {
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
            });
          }
        });

        let newProductList = products.filter(
          (product) => product.id !== id
        );

        setProducts(newProductList);
      });
  };

  // Redux dispatch
  let dispatch = useDispatch();

  // Get cart data from Redux
  let cartState = useSelector((state) => {
    return state.cart;
  });

  // Add item to cart
  let addItemToCart = (product) => {
    // Check whether product already exists
    let checkProduct = cartState.some(
      (cartProduct) => cartProduct.id === product.id
    );

    if (!checkProduct) {
      // Add only once
      dispatch(addItem(product));

      Swal.fire({
        title: "Success",
        text: "Product Added Successfully",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "Oops!",
        text: "Product Already Added",
        icon: "error",
        footer: "<p>Add Some Other Product</p>",
      });
    }
  };

  // Loading
  if (isloading) {
    return (
      <div>
        <center>
          <LifeLine
            color="#32cd32"
            size="large"
            text="Loading..."
            textColor="red"
          />
        </center>
      </div>
    );
  }

  return (
    <>
      <h1>Product List</h1>

      {products.length !== 0 && (
        <section className="products">
          {products.map((product) => (
            <Card
              key={product.id}
              style={{ width: "18rem" }}
              className="product"
            >
              <center>
                <Card.Img
                  variant="top"
                  src={product.image}
                  style={{
                    width: "9rem",
                    height: "12rem",
                  }}
                />
              </center>

              <Card.Body>
                <Card.Title>{product.title}</Card.Title>

                <Card.Text>${product.price}</Card.Text>
              </Card.Body>

              <Card.Footer
                style={{
                  display: "flex",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                }}
              >
                {/* Add to Cart */}
                <Button
                  variant="primary"
                  onClick={() => addItemToCart(product)}
                >
                  <TiShoppingCart />
                </Button>

                {/* Edit */}
                <Button
                  variant="secondary"
                  onClick={() => {
                    navigate(`/update/${product.id}`);
                  }}
                >
                  <CiEdit />
                </Button>

                {/* Delete */}
                <Button
                  variant="danger"
                  onClick={() => handleDelete(product.id)}
                >
                  <MdOutlineDeleteOutline />
                </Button>
              </Card.Footer>
            </Card>
          ))}
        </section>
      )}

      {error && <p>{error}</p>}
    </>
  );
};

export default ProductList;