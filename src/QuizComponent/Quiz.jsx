import React, { useContext, useEffect, useState } from "react";
import "./quiz.css";
import { MyContext } from "../Context";
import { Link, useNavigate } from "react-router-dom";
const Quiz = () => {

  let navigate=useNavigate();
  let [timer,setTimer]=useState(10);

  useEffect(()=>{
      if(timer===0){
        navigate("/result");
        return;
      }
      let interval = setTimeout(() => {
        setTimer(timer - 1);
      }, 1000)
      return ()=>{
        clearInterval(interval);
      }
    },[timer]);


  let [data, setData, index, setIndex] = useContext(MyContext);

  let oneQuest = data[index];

  function handleInput(eve) {
    oneQuest.yourAnswer = eve.target.value;

    setData([...data]);
  }

  return (
    <div className="quiz">
      <header>
        <div>
          <h5>userName</h5>
        </div>
        <div>
          <h5>{timer}</h5>
        </div>
      </header>
      <main>
        <div>{oneQuest.question}</div>
        <div>
          {oneQuest.options.map((e, i) => {
            return (
              <div key={i}>
                <input
                  type="radio"
                  value={e}
                  name="opt"
                  onChange={handleInput}
                  checked={oneQuest.yourAnswer == e ? true : false}
                />
                <label htmlFor="">{e}</label>
              </div>
            );
          })}
        </div>
        <div>
          {data.map((e, i) => {
            return (
              <button
                key={e.id}
                onClick={() => {
                  setIndex(i);
                }}
              >
                {e.id}
              </button>
            );
          })}
        </div>
      </main>
      <footer>
        <div>
          <button
            onClick={() => {
              if (index > 0) {
                setIndex(index - 1);
              }
            }}
          >
            Previous question
          </button>
          <button
            onClick={() => {
              if (index < data.length - 1) {
                setIndex(index + 1);
              }
            }}
          >
            Next Question
          </button>
        </div>
        <div>
          
            <button onClick={()=>{
              let confirmation= confirm("are you sure to submit");
              console.log(confirmation)
              if(confirmation){
                navigate("/result");
              }
            }}>submit</button>
          
        </div>
      </footer>
    </div>
  );
};

export default Quiz;
