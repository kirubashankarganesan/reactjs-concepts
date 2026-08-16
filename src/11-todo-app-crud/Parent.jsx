
import Content from "./Content";
import { createContext, useState } from "react";

export let UserContext = createContext();

function App() {
  
  let [user, setUser] = useState({
    uName: "kirubas",
    age: 20,
    email: "abc@gmail.com",
  });

  return (
    <UserContext.Provider  value={ {user} } >
      <div className="app">
        
        <Content user = {user} />
       
      </div>
    </UserContext.Provider>
  );
}

export default App;