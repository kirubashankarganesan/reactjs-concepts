import { useEffect, useState } from "react";

 import axios from "axios";

function useFetch(url) {
  let [products, setProducts] = useState([]);
  let [error, seterror] = useState("");
  let [isloading, setisloading] = useState(true);

  useEffect(() => {
    let fetchapi = async () => {
      try {
        // let response = await fetch(url);

        let response=await axios.get(url);

       setProducts(response.data);
       
      } catch (error) {
        seterror(error.message);
      } finally {
        setisloading(false);
      }
    };
    fetchapi();
  }, []);
  return { products, error, isloading,setProducts };
}
export default useFetch;




// import { useEffect, useState } from "react";

// function useFetch(url) {
//   let [products, setProducts] = useState([]);
//   let [error, seterror] = useState("");
//   let [isloading, setisloading] = useState(true);

//   useEffect(() => {
//     let fetchapi = async () => {
//       try {
//         let response = await fetch(url);

//         if (response.ok) {
//           let data = await response.json();
//           setProducts(data);
//         } else {
//           throw new Error("data not found");
//         }
//       } catch (error) {
//         seterror(error.message);
//       } finally {
//         setisloading(false);
//       }
//     };
//     fetchapi();
//   }, []);
//   return { products, error, isloading };
// }
// export default useFetch;
