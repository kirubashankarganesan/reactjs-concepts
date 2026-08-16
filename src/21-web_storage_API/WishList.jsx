import React from "react";

import { useDispatch, useSelector } from "react-redux";

import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

import { MdOutlineFolderDelete } from "react-icons/md";

import { removeItem } from "./store/cartSlice";

const WishList = () => {
  // Get cart products from Redux
  let cartProducts = useSelector((state) => state.cart);

  // Redux dispatch
  let dispatch = useDispatch();

  // Remove product
  let handleDelete = (reduxItemId) => {
    dispatch(removeItem(reduxItemId));
  };

  return (
    <div>
      {cartProducts.length !== 0 ? (
        <section className="products">
          {cartProducts.map((product) => (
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
                {/* Remove from cart */}
                <Button
                  variant="danger"
                  onClick={() => handleDelete(product.id)}
                >
                  <MdOutlineFolderDelete />
                </Button>
              </Card.Footer>
            </Card>
          ))}
        </section>
      ) : (
        <h1>Please Purchase Something</h1>
      )}
    </div>
  );
};

export default WishList;