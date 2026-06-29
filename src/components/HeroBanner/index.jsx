import React from "react";
import "./hero-banner.css";
import { Link } from "react-router-dom";

const HeroBanner = ({
  headingTitle,
  headingTitleSpanText,
  headingTitleLink,
  headingTitleText,
  headingTitleSubLink,
}) => {
  return (
    <section className="hero-banner-block-container">
      <div className="hero-banner-block">
        <h1>
          {headingTitle}
          <span> {headingTitleSpanText}</span>
        </h1>
        <div className="hero-banner-links">
          <Link to={"/"} className="hero-banner-url-link">
            {headingTitleLink}
          </Link>
          {headingTitleSubLink && (
            <Link to={"/services"} className="hero-banner-url-sub-link">
              {headingTitleSubLink}
            </Link>
          )}
          <div className="hero-banner-text-link">{headingTitleText}</div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
