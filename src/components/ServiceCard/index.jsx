import React from "react";
import "./service-card.css";
import { serviceData } from "../../db";
import { Link } from "react-router-dom";

const ServiceCard = ({ className, limit }) => {
  const itemsToShow = limit > 0 ? serviceData.slice(0, limit) : serviceData;

  return (
    <div className={`${className} service-card`}>
      <div className="service-card-block-container">
        {itemsToShow.map((element) => {
          return (
            <Link
              to={`/services/${element.id}`}
              key={element.id}
              className="service-card-block"
            >
              <div className="service-card-block-header">
                <img src={element.leftIcon} alt="" />
                <img src={element.rightIcon} alt="" />
              </div>
              <div className="service-card-block-body">
                <h3>{element.title}</h3>
                <p>{element.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceCard;
