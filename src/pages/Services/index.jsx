import React from "react";
import "./services.css";
import HeroBanner from "../../components/HeroBanner";
import ScrollWrapper from "../../components/ScrollWrapper";
import ServiceCard from "../../components/ServiceCard";
import WhyChoose from "../../components/WhyChoose";

const Services = () => {
  return (
    <>
      <section className="services">
        <HeroBanner
          headingTitle="Our"
          headingTitleSpanText="Services"
          headingTitleLink="Home"
          headingTitleText="Services"
        />
        <ScrollWrapper />
        <div className="main-container">
          <div className="inner-container">
            <ServiceCard />
          </div>
        </div>
        <WhyChoose />
      </section>
    </>
  );
};

export default Services;
