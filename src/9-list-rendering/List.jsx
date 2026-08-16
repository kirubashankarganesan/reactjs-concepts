import React, { useState } from "react";
import { FaTrashCan } from "react-icons/fa6";
import "./style.css";
const list = () => {
  let [item, setitem] = useState([
    { id: 1, label: "html-css", checked: true },
    { id: 2, label: "js", checked: true },
    { id: 3, label: "reactjs", checked: false },
  ]);

  return (
    <main>
      <input type="text" />
      <button>add</button>

      <ul>  
        {item.map((item) => {
          return (
            <li key={item.id} className="item">
              <input type="checkbox" checked={item.checked} />
              <label>{item.label}</label>
              <FaTrashCan role="button" tabIndex={0} />
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default list;
