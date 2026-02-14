import React, { useState } from "react";
import dota from './dota.png'
import guiness from './guiness.png'
import nuggets from './nuggets.png'
import tgy from './tgy.jpg'
import youtube from './youtube.png'
import hk from './hk.png'
import "./App.css";
import LandingPage from "./LandingPage";

const initialItems = [
  { id: 1, src: dota },
  { id: 2, src: guiness  },
  { id: 3, src: nuggets },
  { id: 4, src: tgy},
  { id: 5, src: youtube }
];

function ResultScreen({ onNext }) {
  return (
    <div className="result-screen">
      <h1>You've received ✨🍓 </h1>
      <div className="reveal-container">
        <img src={hk} alt="Result" className="reveal-image" />
      </div>
      <button className="next-btn" onClick={onNext}>
        Next
      </button>
    </div>
  );
}


function App() {
  const [slots, setSlots] = useState(Array(5).fill(null));
  const [draggedItem, setDraggedItem] = useState(null);
  const [step, setStep] = useState("trade");

  const handleDrop = (index) => {
    if (!draggedItem) return;
    const newSlots = [...slots];
    newSlots[index] = draggedItem;
    setSlots(newSlots);
  };

  const tradeUp = () => {
    if (slots.every((slot) => slot !== null)) {
      setStep("result");
    } else {
      alert("Add all 5 items first!");
    }
  };

  if (step === "result") {
    return <ResultScreen onNext={() => setStep("next")} />;
  }

  if (step === "next") {
    return <LandingPage />;
  }

  return (
    <div className="app">
      <h1>Click and drag to trade for a special item 🍰🧸🎀 </h1>

      <div className="inventory">
        {initialItems.map((item) => (
          <img
            key={item.id}
            src={item.src}
            alt=""
            draggable
            onDragStart={() => setDraggedItem(item)}
            className="inventory-item"
          />
        ))}
      </div>

      <div className="drop-zone">
        {slots.map((slot, index) => (
          <div
            key={index}
            className="slot"
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
          >
            {slot && <img src={slot.src} alt="" />}
          </div>
        ))}
      </div>

      <button className="trade-btn" onClick={tradeUp}>
        Trade Up
      </button>
    </div>
  );
}

export default App;
