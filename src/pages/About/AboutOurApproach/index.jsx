import React from "react";
import "./about-our-approach.css";
import { ourMission, whyChooseImage } from "../../../assets/images";
import { aboutOurApproach } from "../../../db";

const AboutOurApproach = () => {
  return (
    <>
      <section className="about-our-approach-section">
        <div className="main-container">
          <div className="inner-container">
            <div className="about-our-approach-header-block">
              <div className="about-our-approach-header-left-block">
                <h3>our approach</h3>
                <h2>
                  Crafting <span>impactful</span> digital experiences
                </h2>
              </div>
              <div className="about-our-approach-header-right-block">
                <p>
                  We blend creativity, strategy, and technology to design
                  digital experiences that connect, engage, and inspire. From
                  concept to completion, we deliver tailored solutions that
                  elevate brands and drive results.
                </p>
              </div>
            </div>
            <div className="about-our-approach-body-block-container">
              {aboutOurApproach.map((element) => {
                return (
                  <div
                    key={element.id}
                    className="about-our-approach-body-block"
                  >
                    <div className="about-our-approach-body-img-block">
                      <img src={element.image} alt="" />
                      <span className="about-our-approach-body-img-block-icon">
                        <img src={element.icon} alt="" />
                      </span>
                    </div>
                    <div className="about-our-approach-body-content-block">
                      <h3>{element.title}</h3>
                      <p>{element.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutOurApproach;
