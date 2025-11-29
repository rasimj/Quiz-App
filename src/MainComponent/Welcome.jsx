import React,{useContext} from "react";
import "./wecome.css";
import { Link } from "react-router-dom";
import { MyContext } from "../Context";

const Welcome = () => {

    let allvalues=useContext(MyContext);
    let user = allvalues[4];

  return (
    <div className="welcome">
      <section>
        <h1>{user && user.name + ','} Welcome to the Quiz App</h1>
        {user && (
        <Link to="quiz">
          <button>Start Quiz</button>
        </Link>
  )}
      </section>
    </div>
  );
};

export default Welcome;
