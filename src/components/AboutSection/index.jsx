import React from "react";
import "./about-section.css";
import { Link } from "react-router-dom";
import ButtonLink from "../ButtonLink";
import { iconAboutAgency1 } from "../../assets/images";
import { aboutData } from "../../db";

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="main-container">
        <div className="inner-container">
          <div className="about-left-section">
            <h3>about agency</h3>
            <h2>
              Crafting <span>unique digital</span> experiences that elevate your
              brand
            </h2>
            <ButtonLink to="/about" children={"More About"} />
          </div>
          <div className="about-right-section">
            {aboutData.map((element) => {
              return (
                <div key={element.id} className="about-block">
                  <img src={element.icon} alt="" />
                  <div className="about-content-block">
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
  );
};

export default AboutSection;
