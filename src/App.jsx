import React from "react";
import "./style.css";
import "./theme.css";
import Navbar from "./Components/Navbar";
import Section from "./Components/Section";
import About from "./Components/About";
import Flex from "./Components/Flex";
import Count from "./Components/count";
const App = () => {
  return (
    <div>
      <Navbar />
      <Section />
      <About />
      <Flex />
      <Count />
    </div>
  );
};

export default App;
