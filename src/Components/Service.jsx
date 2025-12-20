import React from "react";
import { ImArrowUpRight2 } from "react-icons/im";
import service1 from "../assets/images/tennis court playing.png";
import service2 from "../assets/images/tennis balls.png";

import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

const Service = () => {
  return (
    <div className="service-content">
      <div className="first-service">
        <div className="btn">Service</div>
        <p>
          Explore our full range of coaching, training, and tennis experiences.
          From first serve to match point — we've got the right program for you
        </p>
        <div className="book">
          Explore More
          <ImArrowUpRight2 size={16} />
        </div>
      </div>
      <div className="second-service">
        <img src={service1} alt="service1" />
        <div className="center">
          <div className="private">
            <p>Training Programs</p>
          </div>
          <div className="bottom">
            <p className="para-bottom">
              Programs designed for all ages and abilities.
            </p>
            <div className="circle">
              <ImArrowUpRight2 className="arrow" size={32} color="#fff" />
            </div>
          </div>
        </div>
      </div>
      <div className="thrid-service">
        <div className="image">
          <img src={service2} alt="service2" />
          <div className="center">
            <div className="private">
              <p>Court Access</p>
            </div>
            <p>Hourly Counrt Rental</p>
          </div>
        </div>
        <p>
          Step into a space built for players — to grow, compete, and thrive.
        </p>
        <div className="down">
          <div className="left">
            <BsArrowLeft className="left-arrow" size={24} />
          </div>
          <div className="right">
            <BsArrowRight className="right-arrow" size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;
