import React from "react";
import "./about-our-team.css";
import {
  ourMission,
  teamOne,
  teamTwo,
  whyChooseImage,
} from "../../../assets/images";
import { aboutOurApproach } from "../../../db";
import ButtonLink from "../../../components/ButtonLink";
import { Link } from "react-router-dom";
import { FaPinterestP } from "react-icons/fa";
import { FaXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";

const AboutOurTeam = () => {
  return (
    <>
      <section className="about-our-team-section">
        <div className="main-container">
          <div className="inner-container about-our-team-container">
            <div className="about-our-team-header-block">
              <div className="about-our-team-header-left-block">
                <h3>our team</h3>
                <h2>
                  Dynamic <span>team</span> of digital experts
                </h2>
              </div>
              <div className="about-our-team-header-right-block">
                <p>
                  Our digital services empower brands with innovative strategies
                  and solutions for sustainable growth and engagement.
                </p>
                <ButtonLink
                  to="/"
                  className="about-our-team-member-link"
                  children={"View All Member"}
                />
              </div>
            </div>
            <div className="about-our-team-body-block-container">
              <div className="about-our-team-body-block">
                <img src={teamOne} alt="" />
                <ul className="about-our-team-icon-container">
                  <li className="about-our-team-icon-block">
                    <Link className="about-our-team-icon-link">
                      <FaPinterestP className="about-our-team-icon" />
                    </Link>
                  </li>
                  <li className="about-our-team-icon-block">
                    <Link className="about-our-team-icon-link">
                      <FaXTwitter className="about-our-team-icon" />
                    </Link>
                  </li>
                  <li className="about-our-team-icon-block">
                    <Link className="about-our-team-icon-link">
                      <FaFacebookF className="about-our-team-icon" />
                    </Link>
                  </li>
                  <li className="about-our-team-icon-block">
                    <Link className="about-our-team-icon-link">
                      <FaInstagram className="about-our-team-icon" />
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="about-our-team-body-block">
                <img src={teamTwo} alt="" />
                <ul className="about-our-team-icon-container">
                  <li className="about-our-team-icon-block">
                    <Link className="about-our-team-icon-link">
                      <FaPinterestP className="about-our-team-icon" />
                    </Link>
                  </li>
                  <li className="about-our-team-icon-block">
                    <Link className="about-our-team-icon-link">
                      <FaXTwitter className="about-our-team-icon" />
                    </Link>
                  </li>
                  <li className="about-our-team-icon-block">
                    <Link className="about-our-team-icon-link">
                      <FaFacebookF className="about-our-team-icon" />
                    </Link>
                  </li>
                  <li className="about-our-team-icon-block">
                    <Link className="about-our-team-icon-link">
                      <FaInstagram className="about-our-team-icon" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutOurTeam;
