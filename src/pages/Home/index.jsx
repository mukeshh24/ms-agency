import React from "react";
import "./home.css";
import HomeHero from "./HomeHero";
import ScrollWrapper from "../../components/ScrollWrapper";
import AboutSection from "../../components/AboutSection";
import HomeService from "./HomeService";
import WhyChoose from "../../components/WhyChoose";

const Home = () => {
  return (
    <>
      <div className="home">
        <HomeHero />
        <ScrollWrapper />
        <AboutSection />
        <HomeService />
        <WhyChoose />
      </div>
    </>
  );
};

export default Home;
