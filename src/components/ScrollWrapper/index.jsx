import React from "react";
import "./scroll-wrapper.css";
import { asteriskIcon } from "../../assets/images";
import { scrollBarData } from "../../db";

const ScrollWrapper = () => {
  return (
    <div className="scroll-wrapper">
      <div className="scroll-track">
        {scrollBarData.map((elemenet) => {
          return (
            <div key={elemenet.id} className="scroll-text">
              <span>
                <img src={elemenet.icon} alt="" />
                {elemenet.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ScrollWrapper;
