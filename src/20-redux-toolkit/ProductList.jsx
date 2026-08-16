import React, { useEffect, useState } from "react";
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
import {useDispatch} from "react-redux"
import {addItem} from "./store/cartSlice";



const ProductList = () => {
  let navigate = useNavigate();
  // useEffect(() => {
  //   fetch("http://localhost:4000/products", { method: "GET" })
  //     .then((response) => {
  //       if (response.ok) {
  //         return response.json();
  //       } else {
  //         throw new Error("search proper data");
  //       }
  //     })
  //     .then((data) => {
  //       setProducts(data);
  //     })
  //     .catch((error) => {
  //       seterror(error.message);
  //     })
  //     .finally(() => {
  //       setisloading(false);
  //     });
  // }, []);

  let { products, error, isloading, setProducts } = useFetch(
    "http://localhost:4000/products",
  );

  let handleDelete = (id) => {
    console.log("ID:", id);

    axios.delete(`http://localhost:4000/products/${id}`).then(() => {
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

      let newProductList = products.filter((product) => product.id !== id);
      setProducts(newProductList);
    });
  };



  
  let dispatch = useDispatch()

  let addItemToCart = (product) => {
      dispatch( addItem( product )  )
  }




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
  } else {
    return (
      <>
        <h1> Product List </h1>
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
                    style={{ width: "9rem", height: "12rem" }}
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
                  <Button variant="primary" onClick={ ()=>addItemToCart(product) }  >
                    <TiShoppingCart />
                  </Button>

                  <Button
                    variant="secondary"
                    onClick={() => {
                      navigate(`/update/${product.id}`);
                    }}
                  >
                    <CiEdit />
                  </Button>
                  <Button
                    variant="danger"
                    onClick={(id) => handleDelete(product.id)}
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
  }
};

export default ProductList;
