import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const Login = () => {
  let navigate = useNavigate();
  let { newuser } = useParams();
  // console.log(newobj);

  let handlenavigate = () => {
    navigate("/");
  };

  return (
    <div>
      <h1>Login - {newuser}</h1>
      <button onClick={handlenavigate}>move to home</button>
    </div>
  );
};

export default Login;
