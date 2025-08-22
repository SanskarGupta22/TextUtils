import React, { useState } from "react";

export default function TextForm(props) {
  const copy = () => {
    navigator.clipboard.writeText(text);
    console.log("copied");
  };
  const handleOn = (event) => {
    setText(event.target.value);
  };
  const remNum = () => {
    const cleanedText = text.replace(/[0-9]/g, "");
    setText(cleanedText);
  };
  //   const mode = () => {
  //     setStyle({
  //       color: "white",
  //       backgroundColor: "dark",
  //     });
  //   };

  const [text, setText] = useState("");
  //   const [style, setStyle] = useState({
  //     color: "dark",
  //     backgroundColor: "white",
  //   });
  return (
    <>
      <div className="mb-3">
        <label htmlFor="myBox" className="form-label">
          <h2>{props.heading}</h2>
        </label>
        <textarea
          className="form-control"
          id="myBox"
          rows="8"
          value={text}
          onChange={handleOn}
          placeholder="Enter the text"
        ></textarea>
      </div>
      <button className="btn btn-primary" onClick={copy}>
        Copy To Clipboard
      </button>
      <button className="btn btn-primary mx-5" onClick={remNum}>
        Remove Numbers
      </button>
      {/* <button className="btn btn-primary" onClick={mode} value={style}>
        Dark Mode
      </button> */}
    </>
  );
}
