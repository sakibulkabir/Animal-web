import React from "react";
import AboutHeader from "../../Images/4.jpg";
import AboutImg from "../../Images/home_about.png";
import "./about.css";

const About = () => {
  return (
    <>
      {/* Header */}
      <section className="about_header">
        <img src={AboutHeader} alt="About Header" />
        <div className="Overlay"></div>
        <div className="header_text">
          <h1>About Us</h1>
          <p>Know more about our journey</p>
        </div>
      </section>

      {/* About Content */}
      <section className="about container">
        <div className="row align-items-center">
          <div className="col-md-5">
            <img src={AboutImg} className="img-fluid about-img" alt="About" />
          </div>

          <div className="col-md-6 offset-md-1">
            <h6>Easy Coding Tutorial</h6>
            <h2>We Always With You...</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem
              aspernatur quis ab! Iusto, veniam obcaecati.
              <br />
              <br />
              Aspernatur eius non quasi quam, eaque modi ipsam sequi dolore illo,
              aperiam quisquam minus debitis.
              <br />
              <br />
              Distinctio, excepturi. Natus magni corporis, tempore quaerat in
              consequatur iste doloribus molestiae fugiat libero a quia
              repellat.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
