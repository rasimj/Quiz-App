import React, { createContext, useState } from "react";
import storage from "./storage.json";
import Router from "./Router";

export let MyContext = createContext();

const Context = () => {
  let [data, setData] = useState(storage);
  let [index, setIndex] = useState(0);
  
  let [user,setUser]=useState(null);

  return (
    <div>
      <MyContext.Provider value={[data, setData, index, setIndex, user, setUser]}>
        <Router></Router>
      </MyContext.Provider>
    </div>
  );
};

export default Context;
