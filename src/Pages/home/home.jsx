import React from "react";
import { motion } from "framer-motion";
import HeaderImg from "../../Images/8.jpg";
import AboutImg from "../../Images/home_about.png";
import Img1 from "../../Images/96.jpg";
import Img2 from "../../Images/9.jpg";
import Img3 from "../../Images/7.jpg";
import second_header from "../../Images/10.jpg";
import "./home.css";

const products = [
  { img: Img1, title: "Horsebrid" },
  { img: Img2, title: "Horsebrid" },
  { img: Img3, title: "Horsebrid" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const ProductCard = ({ img, title, index }) => (
  <motion.div
    className="col-sm-6 col-md-4 mb-4"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeUp}
    transition={{ delay: index * 0.2, duration: 0.8 }}
  >
    <motion.div
      className="box"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <img src={img} alt={title} />
      <div className="box_content">
        <h6>{title}</h6>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button className="btn">Buy Now</button>
      </div>
    </motion.div>
  </motion.div>
);

const Home = () => {
  return (
    <>
      {/* Hero Section with Parallax */}
      <section className="header">
        <motion.img
          src={HeaderImg}
          alt="Hero"
          className="header-img"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 2 }}
        />
        <div className="Overlay"></div>
        <motion.div
          className="HeaderContent"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <h6>
            Why You Not Try Buy A <span>Horse</span> ?
          </h6>
          <button className="btn">Read More</button>
        </motion.div>
      </section>

      {/* About Section */}
      <motion.section
        className="about container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 1 }}
      >
        <div className="row align-items-center">
          <div className="col-md-5">
            <motion.img
              src={AboutImg}
              alt="About"
              className="img-fluid about-img"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="col-md-6 offset-md-1">
            <h6>Easy Coding Tutorial</h6>
            <h2>We Always With You...</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur
              suscipit magni, aliquam rem eaque!
            </p>
          </div>
        </div>
      </motion.section>

      {/* Products Section */}
      <section className="details container">
        <div className="row">
          {products.map((item, index) => (
            <ProductCard key={index} {...item} index={index} />
          ))}
        </div>
      </section>

      {/* Second Header with Parallax */}
      <section className="second_header">
        <motion.img
          src={second_header}
          alt="Second Header"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 2 }}
        />
        <div className="Overlay"></div>
      </section>

      {/* Repeat Products Section */}
      <section className="details container">
        <div className="row">
          {products.map((item, index) => (
            <ProductCard key={index + 10} {...item} index={index} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;
