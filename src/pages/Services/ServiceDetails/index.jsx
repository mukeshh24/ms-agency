import React, { useEffect, useState } from "react";
import "./service-details.css";
import { Link, NavLink, useParams } from "react-router-dom";
import HeroBanner from "../../../components/HeroBanner";
import ScrollWrapper from "../../../components/ScrollWrapper";
import { serviceData } from "../../../db";
import { arrowAccent, whyChooseImage } from "../../../assets/images";

const ServiceDetails = () => {
  const { id } = useParams();

  const [data, setData] = useState({});

  useEffect(() => {
    const serviceSingleData = serviceData.filter(
      (element) => element.id === parseInt(id),
    );

    if (serviceSingleData) {
      setData(serviceSingleData[0]);
    }
  }, [id]);

  const headingTitle = data?.title ? data?.title.split(" ")[0] : "";
  const headingTitleSpanText = data?.title
    ? data?.title.split(" ").slice(1).join(" ")
    : "";
  const headingTitleText = data?.title ? data?.title : "";

  return (
    <section className="services">
      <HeroBanner
        headingTitle={headingTitle}
        headingTitleSpanText={headingTitleSpanText}
        headingTitleLink="Home"
        headingTitleSubLink="Services"
        headingTitleText={headingTitleText}
      />
      <ScrollWrapper />
      <div className="main-container">
        <div className="inner-container">
          <div className="service-details-container">
            <div className="services-details-content-block">
              <div className="services-details-content">
                <img src={whyChooseImage} alt="" />
                <p>{data.about}</p>
                <p>{data.aboutExtra}</p>
                <h2>
                  Key <span>feature</span> of {data.title}
                </h2>
                <p>{data.features}</p>
                <p>{data.featuresExtra}</p>
                <h2>
                  Our <span>process</span> of {data.title}
                </h2>
                <p>{data.process}</p>
              </div>
            </div>
            <div className="services-details-services-block">
              <div className="services-details-services-category">
                <h3>services category</h3>
                <ul className="service-details-categories">
                  {serviceData.map((element) => {
                    return (
                      <li key={element.id}>
                        <NavLink
                          to={`/services/${element.id}`}
                          className="service-category-link"
                        >
                          <span>{element.title}</span>
                          <img src={arrowAccent} alt="" />
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetails;
