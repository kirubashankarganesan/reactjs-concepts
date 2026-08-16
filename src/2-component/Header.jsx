function Header(props) {
    console.log(props);
    
  return (
    <>
      <h1>Header {props.user} </h1>
    </>
  );
}

export default Header;

// function Header({ name, age }) {
//   return (
//     <>
//       <h1>Header</h1>
//       <h2>{name}</h2>
//       <h2>{age}</h2>
//     </>
//   );
// }

// export default Header;