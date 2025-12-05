import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactHeader from "../../Images/7.jpg";
import "./contact.css";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, number, message } = formData;

    if (!name || !email || !number || !message) {
      setError("All fields are required!");
      return;
    }

    // Simple email validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email!");
      return;
    }

    // Success
    setSuccess(true);
    setFormData({ name: "", email: "", number: "", message: "" });

    // Auto-hide success after 3 seconds
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <>
      {/* Header */}
      <section className="contact_header">
        <motion.img
          src={ContactHeader}
          alt="Contact Header"
          className="header-img"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2 }}
        />
        <div className="Overlay"></div>
      </section>

      {/* Contact Form */}
      <motion.section
        className="contact_form container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 1 }}
      >
        <div className="row justify-content-center">
          <div className="col-sm-9">
            <form onSubmit={handleSubmit}>
              <h6>Contact Us Now</h6>

              {error && <p className="error">{error}</p>}

              <AnimatePresence>
                {success && (
                  <motion.p
                    className="success"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    Message sent successfully!
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  className="form-control"
                  placeholder="Your Name"
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  className="form-control"
                  placeholder="Your Email"
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Number</label>
                <input
                  type="number"
                  name="number"
                  value={formData.number}
                  className="form-control"
                  placeholder="Your Number"
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>How We Can Help You</label>
                <textarea
                  rows="6"
                  name="message"
                  value={formData.message}
                  className="form-control"
                  placeholder="Describe your request"
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="btn">
                Submit Now
              </button>
            </form>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default Contact;
