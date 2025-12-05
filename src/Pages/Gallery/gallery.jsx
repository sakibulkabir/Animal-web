import React, { useState } from "react";
import { motion } from "framer-motion";
import GalleryHeader from "../../Images/9.jpg";
import Img1 from "../../Images/2.jpg";
import Img2 from "../../Images/3.jpg";
import Img3 from "../../Images/7.jpg";
import Img4 from "../../Images/4.jpg";
import Img5 from "../../Images/5.jpg";
import Img6 from "../../Images/8.jpg";
import "./gallery.css";

const images = [
  { src: Img1, category: "Horse" },
  { src: Img2, category: "Horse" },
  { src: Img3, category: "Horse" },
  { src: Img4, category: "Car" },
  { src: Img5, category: "Car" },
  { src: Img6, category: "Car" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });

  const filteredImages =
    filter === "All"
      ? images
      : images.filter((img) => img.category === filter);

  const openLightbox = (index) => setLightbox({ open: true, index });
  const closeLightbox = () => setLightbox({ ...lightbox, open: false });
  const prevImage = () =>
    setLightbox({
      ...lightbox,
      index: (lightbox.index - 1 + filteredImages.length) % filteredImages.length,
    });
  const nextImage = () =>
    setLightbox({
      ...lightbox,
      index: (lightbox.index + 1) % filteredImages.length,
    });

  return (
    <>
      {/* Header */}
      <section className="gallery_header">
        <motion.img
          src={GalleryHeader}
          alt="Gallery Header"
          className="header-img"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2 }}
        />
        <div className="Overlay"></div>
      </section>

      {/* Filter Tabs */}
      <div className="filter-tabs container text-center my-4">
        {["All", "Horse", "Car"].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <section className="gallery_main container">
        <div className="row">
          {filteredImages.map((img, index) => (
            <motion.div
              className="col-sm-6 col-md-4 mb-4"
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: index * 0.15, duration: 0.7 }}
            >
              <motion.div
                className="box"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(index)}
              >
                <img src={img.src} className="img-fluid" alt={`Gallery ${index}`} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox.open && (
        <div className="lightbox">
          <span className="close" onClick={closeLightbox}>
            &times;
          </span>
          <img
            src={filteredImages[lightbox.index].src}
            alt="Large"
            className="lightbox-img"
          />
          <span className="prev" onClick={prevImage}>
            &#10094;
          </span>
          <span className="next" onClick={nextImage}>
            &#10095;
          </span>
        </div>
      )}
    </>
  );
};

export default Gallery;
