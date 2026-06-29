import React from "react";
import "./home-hero.css";
import { Link } from "react-router-dom";
import ButtonLink from "../../../components/ButtonLink";
import { dmaVideo } from "../../../assets/images";
import { FaArrowRight } from "react-icons/fa";

const HomeHero = () => {
  return (
    <section className="main-hero-container">
      <div className="hero-main-bg">
        <video loop autoPlay muted>
          <source src={dmaVideo} />
        </video>
      </div>
      <div className="home-hero-main-content-block">
        <div className="main-container">
          <div className="inner-container">
            <div className="home-hero-main-content-header">
              <h1>We’re product marketing leaders in B2B SaaS</h1>
              <p>
                transforming products into powerful stories and go-to-market
                strategies that sell.
              </p>
              <ButtonLink
                to="/contact"
                children={"Contact Us"}
                className={"mx-auto home-hero-block-link-mobile-none"}
              />
              <Link to={"/contact"} className="home-hero-block-link">
                <FaArrowRight />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
