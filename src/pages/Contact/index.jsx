import React from "react";
import "./contact.css";
import HeroBanner from "../../components/HeroBanner";
import ScrollWrapper from "../../components/ScrollWrapper";
import ContactUsForm from "./ContactUsForm";
import ContactUsGoogleMap from "./ContactUsGoogleMap";

const Contact = () => {
  return (
    <>
      <section className="contact">
        <HeroBanner
          headingTitle="Contact"
          headingTitleSpanText="Us"
          headingTitleLink="Home"
          headingTitleText="Contact"
        />
        <ScrollWrapper />
        <ContactUsForm />
        <ContactUsGoogleMap />
      </section>
    </>
  );
};

export default Contact;
