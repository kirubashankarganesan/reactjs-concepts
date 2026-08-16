import React from "react";
import PropTypes from "prop-types";
const Productdetail = ({
  deepname = "samsung",
  deepprice = 15000,
  deepdescription = "8 gb ram",
}) => {
  //   console.log(props);

  return (
    <>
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
