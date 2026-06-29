import React from "react";
import "./button-link.css";
import { Link } from "react-router-dom";

const ButtonLink = ({ className, children, to }) => {
  return (
    <Link to={to} className={`${className} btn-content-link`}>
      {children}
    </Link>
  );
};

export default ButtonLink;
