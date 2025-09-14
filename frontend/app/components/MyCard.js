// In order to use react hooks (`useState`, `useEffect`), we must specify that this component runs on the client
"use client";
// We import react functions
import { useEffect, useState } from "react";
// Import the styles from the css file.
import classes from "./my-card-styles.module.css";

function MyCard(props) {
  // Creating a React State to keep the num `clicks
  // need to use useState since js doesn't have local variables
  const [numClicks, setNumClicks] = useState(0);


  // Use effect runs what is in the curly brackets every time num clicks is changed
  useEffect(() => {
    if (numClicks === 10){
      alert("You've pressed the button 10 times!")
    }
  }, [numClicks])

  // Handler function to increase the number of clicks by one
  function incrementNumClicks() {
    // Increases number of clicks by one 
    setNumClicks(numClicks + 1);
  }

  return (
    <div className={classes.container}>
      <h2 className={classes.title}>{props.title}</h2>
      <p className={classes.text}>{props.text}</p>
      <button onClick={incrementNumClicks}>{props.buttonText}</button>
      <p>
        You clicked the button{" "}
        <span className={classes.counter}>{numClicks}</span> times!
      </p>
    </div>
  );
}

export default MyCard;
