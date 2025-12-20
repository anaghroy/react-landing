import React from "react";
import "./style.css";
import './theme.css'
import Navbar from "./Components/Navbar";
import Section from "./Components/Section";
import About from "./Components/About";
import Flex from "./Components/Flex";
const App = () => {
  return (
    <div>
      <Navbar />
      <Section />
      <About/>
      <Flex/>
    </div>
  );
};

export default App;
