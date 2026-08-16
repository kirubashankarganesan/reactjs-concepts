import React, { useState } from "react";
import { FaTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import "./style.css";
const list = () => {
  let [item, setitem] = useState([
    { id: 1, label: "html-css", checked: true },
    { id: 2, label: "js", checked: true },
    { id: 3, label: "reactjs", checked: false },
  ]);

  let [newitem, setnewitem] = useState("");

  let handlecheck = (id) => {
    let newlistitem = item.map((item) => {
      return item.id === id ? { ...item, checked: !item.checked } : item;
    });

    setitem(newlistitem);
  };

  let [isediting, setisediting] = useState(false);

  let handleupdate = (id) => {
    setisediting(true);
  };

  return (
    <main>
      <input
        type="text"
        value={newitem}
        placeholder="add new item"
        onChange={(e) => {
          setnewitem(e.target.value);
        }}
      />
      <button>{isediting ? "save" : "Add"}</button>

      <ul>
        {item.map((item) => {
          return (
            <li key={item.id} className="item">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => {
                  handlecheck(item.id);
                }}
              />
              <label>{item.label}</label>
              <FaEdit role="button" tabIndex={0} onClick={handleupdate} />
              <FaTrashCan role="button" tabIndex={0} />
            </li>
          );
        })}
      </ul>
    </main>
  );
};

export default list;
