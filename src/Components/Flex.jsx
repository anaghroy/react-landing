import { SiHomeassistantcommunitystore } from "react-icons/si";
import person from "../assets/images/A man standing outdo.png";
import { FaCircle } from "react-icons/fa";
const Flex = () => {
  return (
    <div className="main-content-part-2">
      <div className="first-part">
        <SiHomeassistantcommunitystore size={32} />
        <p>
          Professional hard courts{" "}
          <span>with tournament-grade lighting climate control — play in </span>
          perfect conditions, in any season.
        </p>
        <div className="btn">
          <div className="circle">
            <FaCircle className="status-icon" color="#fff" size={22} />
          </div>
          <p>Game Mode</p>
        </div>
      </div>
      <div className="second-part">
        <img src={person} alt="person" />
        <div className="private">
          <p>Private & Group Lessons</p>
        </div>
      </div>
      <div className="thrid-part">
        <div className="row">
          <h1>100+</h1>
          <span>Pro Coaches</span>
          <p>
            Certified professionals ready to boost your, game from first serve
            to tournament level
          </p>
        </div>
        <div className="bottom-1">
          <span>Beginner</span>
          <div className="icons">
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
          </div>
          <p>55</p>
        </div>
        <div className="bottom-1">
          <span>Intermediate</span>
          <div className="icons" id="circle-2">
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
          </div>
          <p>40</p>
        </div>
        <div className="bottom-1">
          <span>Advanced</span>
          <div className="icons" id="circle-3">
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
            <FaCircle color="#2EB3FF" size={15} />
          </div>
          <p>35</p>
        </div>
      </div>
    </div>
  );
};

export default Flex;
