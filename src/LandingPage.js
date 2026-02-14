import React, { useState } from "react";
import "./LandingPage.css";
import cat from './cat.gif';
import catDeux from './peach2.gif';

export default function LandingPage() {
  const [isSwapped, setIsSwapped] = useState(false);
  const [isYes, setIsYes] = useState(false);

  const handleHover = () => {
    setIsSwapped(!isSwapped);
  };

  const handleClick = () => {
    setIsYes(true);
  };
    return isYes ? (<>
    <img src={catDeux} alt=""/>
     yayyyy
    </>)
    : 
    (<>
      <img src={cat} alt=""/>
      <h1> Will you be my valentine? </h1>
      {isSwapped ? (
        <div className="button-container">
          <button className="no" onMouseEnter={handleHover}>
            No
          </button>
          <button className="yes" onClick={handleClick}>Yes</button>
        </div>
      ) : (
        <div className="button-container">
          <button className="yes" onClick={handleClick}>Yes</button>
          <button className="no" onMouseEnter={handleHover}>
            No
          </button>
        </div>
      )}
      </>)
}