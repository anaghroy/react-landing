import React from "react";
import { ImArrowUpRight2 } from "react-icons/im";
const Navbar = () => {
  return (
    <div className="navbar">
      <h2>Horizon Courts</h2>
      <div className="nav-center">
        <a href="#" className="about">About Us</a>
        <a href="#">Services</a>
        <a href="#">Coaches</a>
        <a href="#">Events</a>
        <a href="#">Contents</a>
      </div>
      <div className="book">
        Book now
        <ImArrowUpRight2 className="icon" size={16}/>
      </div>
    </div>
  );
};

export default Navbar;
