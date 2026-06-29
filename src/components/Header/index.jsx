import React, { useEffect } from "react";
import "./header.css";
import { FaXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";
import { TbGridDots } from "react-icons/tb";
import { headerNavLinks } from "../../db";
import { Link, NavLink, useLocation } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { iconLocation, iconMail, iconPhone } from "../../assets/images";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
  const location = useLocation();

  useEffect(() => {
    const navbar = document.getElementById("navbarToggleMenu");
    if (navbar?.classList.contains("show")) {
      const bsCollapse = bootstrap.Collapse.getInstance(navbar);
      bsCollapse?.hide();
    }
  }, [location]);

  return (
    <>
      <header className="header">
        <div className="main-container">
          <div className="inner-container">
            <Link to={"/"} className="header-logo">
              MS-Agency
            </Link>
            <ul>
              {headerNavLinks.map((element) => {
                return (
                  <li key={element.id}>
                    <NavLink to={element.link} className="header-nav-link">
                      {element.title}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
            <div className="header-social-links">
              <Link to="/" className="header-social-icon-block">
                <FaXTwitter className="header-social-icon" />
              </Link>
              <Link to="/" className="header-social-icon-block">
                <FaFacebookF className="header-social-icon" />
              </Link>
              <Link to="/" className="header-social-icon-block">
                <FaInstagram className="header-social-icon" />
              </Link>
              <button
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasExample"
                aria-controls="offcanvasExample"
                className="header-social-icon-block header-social-icon-unique-block"
              >
                <TbGridDots className="header-social-icon header-social-unique-icon" />
              </button>
            </div>
            <button
              className="header-hamburger-menu-btn"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarToggleMenu"
              aria-controls="navbarToggleMenu"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <GiHamburgerMenu />
            </button>
          </div>
        </div>
        <div
          className="collapse header-hamburger-menu-content"
          id="navbarToggleMenu"
        >
          <div className="header-hamburger-menu-content-block">
            <div className="main-container">
              <div className="inner-container">
                <ul className="header-hamburger-menu-content-block-ul">
                  {headerNavLinks.map((element) => {
                    return (
                      <li key={element.id}>
                        <NavLink
                          to={element.link}
                          className="header-nav-mobile-link"
                        >
                          {element.title}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div
        className="offcanvas offcanvas-end header-offcanvas"
        tabIndex="-1"
        id="offcanvasExample"
        aria-labelledby="offcanvasExampleLabel"
      >
        <div className="offcanvas-header header-offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasExampleLabel"></h5>
          <button
            type="button"
            className="header-offcanvas-btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          >
            <RxCross2 />
          </button>
        </div>
        <div className="offcanvas-body header-offcanvas-body-block">
          <div className="header-offcanvas-body-content">
            <div className="header-offcanvas-body-content-block">
              <img src={iconPhone} alt="" />
              <h3>Phone</h3>
              <p>+91 8888888888</p>
            </div>
            <div className="header-offcanvas-body-content-block">
              <img src={iconMail} alt="" />
              <h3>Email</h3>
              <p>mukesh@gmail.com</p>
            </div>
            <div className="header-offcanvas-body-content-block">
              <img src={iconLocation} alt="" />
              <h3>address</h3>
              <p>Mumbai</p>
            </div>
            <div className="header-offcanvas-body-content-block">
              <h3>stay connected</h3>
              <div className="header-offcanvas-social-links">
                <Link to="/" className="header-offcanvas-social-icon-block">
                  <FaXTwitter className="header-offcanvas-social-icon" />
                </Link>
                <Link to="/" className="header-offcanvas-social-icon-block">
                  <FaFacebookF className="header-offcanvas-social-icon" />
                </Link>
                <Link to="/" className="header-offcanvas-social-icon-block">
                  <FaInstagram className="header-offcanvas-social-icon" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
