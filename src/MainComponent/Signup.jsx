import { useState } from "react";
import "./signup.css";
import { useNavigate } from "react-router-dom";


const Signup = () => {

  let navigate = useNavigate();

  let  [signupState,setSignup] = useState({
    username: "",
    email: "",
    password: "",
    quiz:null,
  });

  const handleInput = (eve) => {
    setSignup({...signupState, [eve.target.name]: eve.target.value})
  };

  async function handleSubmit(eve) {
    eve.preventDefault();
    let res = await fetch("https://690ed499bd0fefc30a059c51.mockapi.io/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(signupState)
    });

    let userResult = await res.json();

   

    setSignup({
      name: "",
      email: "",
      password: "",
      quiz:null,
    });

     if (typeof userResult === "object"){
      navigate("/login");
    }
    
  }


  return (
    <div className="signup">
      <form action="" onSubmit={handleSubmit}>
        <h1>Signup</h1>
        <input type="text" placeholder="enter the user name" name="name" onInput={handleInput} />
        <input type="email" placeholder="enter the email" name="email" onInput={handleInput} />
        <input type="password" placeholder="enter the passwords" name="password" onInput={handleInput} />
        <input type="submit" disabled={signupState.name && signupState.email && signupState.password 
          ? false
          : true
        } />
      </form>
    </div>
  );
};

export default Signup;
