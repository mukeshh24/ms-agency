import React from "react";
import "./contact-us-form.css";
import { iconMail, iconPhone } from "../../../assets/images";

const ContactUsForm = () => {
  return (
    <>
      <section className="contact-us-form">
        <div className="main-container">
          <div className="inner-container">
            <div className="contact-us-form-container">
              <div className="contact-us-form-left-block">
                <div className="contact-us-form-left-block-top">
                  <h2>
                    Get in <span>touch</span> with us
                  </h2>
                  <p>
                    We'd love to hear from you! Whether you have questions, need
                    support, or want to discuss a project, feel free to reach
                    out.
                  </p>
                </div>
                <div className="contact-us-form-left-block-medium">
                  <div className="contact-us-form-left-block-medium-block">
                    <img src={iconPhone} alt="" />
                    <div className="contact-us-form-left-block-medium-block-bottom">
                      <h3>phone number</h3>
                      <p>+91 88888888</p>
                    </div>
                  </div>
                  <div className="contact-us-form-right-block-medium-block">
                    <img src={iconMail} alt="" />
                    <div className="contact-us-form-right-block-medium-block-bottom">
                      <h3>email</h3>
                      <p>mukesh@gmail.com</p>
                    </div>
                  </div>
                </div>
                <div className="contact-us-form-left-block-bottom">
                  <img src={iconPhone} alt="" />
                  <div className="contact-us-form-left-block-bottom-block">
                    <h3>phone number</h3>
                    <p>+91 12345678</p>
                  </div>
                </div>
              </div>
              <div className="contact-us-form-right-block">
                <div className="contact-us-form-right-block-form">
                  <input type="text" placeholder="First Name" required />
                  <input type="text" placeholder="Last Name" required />
                  <input type="number" placeholder="Phone No" required />
                  <input type="email" placeholder="E-mail" required />
                  <textarea cols={6} rows={4} placeholder="Message"></textarea>
                  <button className="contact-us-form-submit-btn">
                    Sumbit Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUsForm;
