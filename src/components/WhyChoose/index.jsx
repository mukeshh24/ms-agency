import React from "react";
import "./why-choose.css";
import { whyChooseImage } from "../../assets/images";
import { whyChooseData } from "../../db";

const WhyChoose = () => {
  return (
    <section className="why-choose-section">
      <div className="main-container">
        <div className="inner-container">
          <div className="why-choose-header-block">
            <div className="why-choose-header-left-block">
              <h3>why choose</h3>
              <h2>
                Expertise for <span>your digital</span> growth journey
              </h2>
            </div>
            <div className="why-choose-header-right-block">
              <p>
                Our dedicated team is committed to understanding your unique
                needs, ensuring that we provide innovative strategies that drive
                results. With a focus on quality and integrity.
              </p>
            </div>
          </div>
          <div className="why-choose-body-block">
            <div className="why-choose-block-left-block">
              {whyChooseData.map((element) => {
                return (
                  <div key={element.id} className="why-choose-block">
                    <h3>{element.title}</h3>
                    <p>{element.desc}</p>
                  </div>
                );
              })}
            </div>
            <div className="why-choose-block-right-block">
              <img src={whyChooseImage} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
