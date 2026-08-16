import React, { useContext } from "react";
import PropTypes from "prop-types";
import { userContext } from "./Parent";
const Productdetail = ({
  deepname = "samsung",
  deepprice = 15000,
  deepdescription = "8 gb ram",
}) => {
  //   console.log(props);

  const { user } = useContext(userContext);
  console.log(user);

  return (
    <>
    <section>
      <article>
        <h1>username: {user.uname}</h1>
        <h1>age: {user.age}</h1>
        <h1>email: {user.email}</h1>
      </article>
    </section>
      <h1>{deepname}</h1>
      <h1>{deepprice}</h1>
      <h1>{deepdescription}</h1>
    </> 
  );
};

export default Productdetail;

// Productdetail.defaultProps = {
//   deepname: "samsung",
//   deepprice: 15000,
//   deepdescription: "8 gb ram ",
// };
Productdetail.propTypes = {
  deepname: PropTypes.string.isRequired,
  deepprice: PropTypes.number.isRequired,
  deepdescription: PropTypes.string.isRequired,
};
