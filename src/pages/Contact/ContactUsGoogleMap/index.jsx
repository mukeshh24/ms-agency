import React from "react";
import "./contact-us-google-map.css";

const ContactUsGoogleMap = () => {
  return (
    <>
      <section className="contact-us-google-map">
        <div className="main-container">
          <div className="inner-container">
            <div className="contact-us-google-map-block">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.75589892114!2d72.71353743240677!3d19.081758710829543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1782739482451!5m2!1sen!2sin"
                width="600"
                height="450"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUsGoogleMap;
