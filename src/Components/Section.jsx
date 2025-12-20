import React from "react";
import image from "../assets/images/center.jpg";
import user1 from "../assets/images/user1.jpg";
import user2 from "../assets/images/user2.jpg";
import user3 from "../assets/images/user3.jpg";
import { ImArrowUpRight2 } from "react-icons/im";
const Section = () => {
  return (
    <div className="center">
      <div className="image">
        <img src={image} alt="center-image" />
        <div className="content">
          <p>Unleash Your Inner Champion Today.</p>
          <p>All In One Place.</p>
          <div className="content-2">
            <p>
              Join the ultimate tennis experience —— where passion meets
              performance.
              <br /> and every swing bring you closer to victory.
            </p>
          </div>
          <div className="book">Start your own journey</div>
          <div className="bottom-image">
            <div className="left">
              <p>
                Trian with real professionals.
                <br /> Get the real results.
              </p>
              <div className="image-cont">
                <img src={user1} alt="user-profile" />
                <img src={user2} alt="user-profile" />
                <img src={user3} alt="user-profile" />
              </div>
            </div>
            <div className="right">
              <p>
                Instagram <ImArrowUpRight2 size={16} />
              </p>
              <p>
                Facebook <ImArrowUpRight2 size={16} />
              </p>
              <p>
                Tik Tok <ImArrowUpRight2 size={16} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section;
