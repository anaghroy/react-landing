import React from "react";
import "./style.css";
import './theme.css'
import Navbar from "./Components/Navbar";
import Section from "./Components/Section";
import About from "./Components/About";
const App = () => {
  return (
    <div>
      <Navbar />
      <Section />
      <About/>
    </div>
  );
};

export default App;
