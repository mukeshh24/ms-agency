import React from "react";
import "./home-service.css";
import { Link } from "react-router-dom";
import ButtonLink from "../../../components/ButtonLink";
import { arrowAccent, iconAboutAgency1 } from "../../../assets/images";
import { serviceData } from "../../../db";
import ServiceCard from "../../../components/ServiceCard";

const HomeService = () => {
  return (
    <section className="home-service-section">
      <div className="main-container">
        <div className="inner-container">
          <div className="home-service-header-block">
            <div className="home-service-header-left-block">
              <h3>our services</h3>
              <h2>
                Our <span>digital services</span> to grow your brand
              </h2>
            </div>
            <div className="home-service-header-right-block">
              <p>
                Our digital services empower brands with innovative strategies
                and solutions for sustainable growth and engagement.
              </p>
              <ButtonLink to="/services" children={"All Services"} />
            </div>
          </div>
          <ServiceCard className="home-service-card" limit={3} />
        </div>
      </div>
    </section>
  );
};

export default HomeService;
