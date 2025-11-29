import React, { useState,useContext  } from "react";
import "./signup.css";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../Context";


const Login = () => {
  let allvalues=useContext(MyContext);
  let user = allvalues[4];
  let setUser = allvalues[5];

  console.log(user,setUser);


  let navigate = useNavigate(); 

  let [loginState, setLoginState] =useState({
    email:"",
    password:"",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    let res = await fetch(
      `https://690ed499bd0fefc30a059c51.mockapi.io/users?email=${loginState.email}&password=${loginState.password}`
    );
    let oneUser = await res.json();
    
  console.log(typeof oneUser);

    if (typeof oneUser === "object"){
      setUser(oneUser[0]);

      navigate("/");
    }
  }


  function handleInput(e){
    setLoginState({...loginState, [e.target.name]: e.target.value});  
  }

  return (
    <div className="signup">
      <form onSubmit={handleSubmit}>
        <h1>Login</h1>
        <input type="email" name="email" placeholder="enter the email" value={loginState.email} onInput={handleInput}/>
        <input type="password" name="password" placeholder="enter the password" value={loginState.password} onInput={handleInput} />
        <input type="submit" disabled={(loginState.email && loginState.password ? false :true)} />
      </form>
    </div>
  );
};

export default Login;
