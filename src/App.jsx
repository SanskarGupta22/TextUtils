import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";

function App() {
  const [style, setStyle] = (document.body.style.backgroundColor = "white");
  const togglemode = () => {
    if (document.body.style.backgroundColor == "white") {
      document.body.style.backgroundColor = "Grey";
    } else {
      document.body.style.backgroundColor = "white";
    }
  };

  return (
    <Router>
      <Navbar title="TextUtils" aboutTitle="About us" />
      <div className="container  my-3">
        <TextForm heading="Enter the Text" />
      </div>
      <button
        className="btn btn-primary mx-5"
        value={style}
        onClick={togglemode}
      >
        Change Mode
      </button>
    </Router>
  );
}

export default App;
