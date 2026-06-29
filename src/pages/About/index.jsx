import React from "react";
import "./about.css";
import HeroBanner from "../../components/HeroBanner";
import ScrollWrapper from "../../components/ScrollWrapper";
import AboutSection from "../../components/AboutSection";
import AboutOurApproach from "./AboutOurApproach";
import AboutOurTeam from "./AboutOurTeam";

const About = () => {
  return (
    <>
      <section className="about">
        <HeroBanner
          headingTitle="About"
          headingTitleSpanText="Us"
          headingTitleLink="Home"
          headingTitleText="About"
        />
        <ScrollWrapper />
        <AboutSection />
        <AboutOurApproach />
        <AboutOurTeam />
      </section>
    </>
  );
};

export default About;
