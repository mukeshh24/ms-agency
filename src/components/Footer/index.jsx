import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";
import { footerNavLinks, footerSupportLinks } from "../../db";
import { FaPinterestP } from "react-icons/fa";
import { FaXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="main-container">
          <div className="footer-contact-us-block-container">
            <div className="footer-contact-us-block">
              <h3>Let's Collaborate</h3>
              <h2>Let's Work Together</h2>
              <Link to={"/contact"} className="footer-contact-us-block-link">
                <FaArrowRight />
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>
          <div className="inner-container">
            <div className="footer-block-container">
              <div className="footer-our-company-block">
                <Link to={"/"} className="footer-logo">
                  MS-Agency
                </Link>
                <div className="footer-contact">
                  <p>
                    <FaPinterestP className="footer-contact-icon" />
                    <span>8888888888</span>
                  </p>
                  <p>
                    <FaPinterestP className="footer-contact-icon" />
                    <span>mukesh@gmail.com</span>
                  </p>
                </div>
              </div>
              <div className="footer-quick-links-block">
                <h3>quick link</h3>
                <ul>
                  {footerNavLinks.map((element) => {
                    return (
                      <li key={element.id}>
                        <Link to={element.link} className="footer-quick-link">
                          {element.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="footer-subscribe-block">
                <h3>Subscribe our newsletter</h3>
                <div className="footer-subscribe-email-block">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter your email"
                  />
                  <button>Subscribe</button>
                </div>
                <ul className="footer-subscribe-icon-container">
                  <li className="footer-subscribe-icon-block">
                    <Link to={"/"} className="footer-subscribe-icon-link">
                      <FaPinterestP className="footer-subscribe-icon" />
                    </Link>
                  </li>
                  <li className="footer-subscribe-icon-block">
                    <Link to={"/"} className="footer-subscribe-icon-link">
                      <FaXTwitter className="footer-subscribe-icon" />
                    </Link>
                  </li>
                  <li className="footer-subscribe-icon-block">
                    <Link to={"/"} className="footer-subscribe-icon-link">
                      <FaFacebookF className="footer-subscribe-icon" />
                    </Link>
                  </li>
                  <li className="footer-subscribe-icon-block">
                    <Link to={"/"} className="footer-subscribe-icon-link">
                      <FaInstagram className="footer-subscribe-icon" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom-block">
              <p>
                © {new Date().getFullYear()} <span>MSAgency</span>. All rights
                reserved.
              </p>
              <p>Made with ❤️ by Mukesh Suthar</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
