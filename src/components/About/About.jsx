import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import "./About.css";
import { IMAGES } from "../../assets/images";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <>
      <section id="about" className="about-section">
        <div className="text-center pt-5 mb-5">
          <h2 className="about-title fst-italic">About Us</h2>
          <p className="about text-secondary" data-aos="fade-up">
            Follow instruction for more
          </p>
        </div>

        <div className="container about-content">
          <div className="row align-items-center min-vh-50">
            <div
              className="col-md-6 col-lg-6 d-flex justify-content-center mb-4 mb-lg-0 left1"
              data-aos="fade-left"
            >
              <div className="about-image-container">
                <img
                  src={IMAGES.about1}
                  alt="Organic Plant"
                  className="img-fluid"
                />
              </div>
            </div>

            <div
              className="col-md-6 col-lg-6 text-white px-4 left2"
              data-aos="fade-right"
            >
              <h2 className="display-4 fw-bold lh-sm mb-4">
                Make your <span className="text-warning">organic</span>
                <br /> garden
              </h2>
              <p className="text-secondary fs-5 lh-base">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Repellendus dicta velit eius ut blanditiis molestias dolor magni
                soluta veniam, est quaerat tenetur illo tempora necessitatibus
                aperiam ratione nostrum assumenda quibusdam dolores, ipsa fugit
                officia modi! Omnis dolor totam fugiat tenetur.
              </p>
            </div>
          </div>
        </div>

        <div className="container about-content">
          <div className="row align-items-center min-vh-50">
            <div
              className="col-md-6 col-lg-6 text-white px-4 mb-4 mb-lg-0 left1"
              data-aos="fade-left"
            >
              <h2 className="display-4 fw-bold lh-sm mb-4">
                Come with us <br />
                <span className="text-warning"> grow up</span> your plant
              </h2>
              <p className="text-secondary">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Perspiciatis maiores rem necessitatibus nisi iure reprehenderit
                dolores ipsam voluptates adipisci, quia, fugit fuga! Ab eius
                repudiandae, nemo voluptas ipsum harum quaerat, ad quam ipsam
                cum dicta vero voluptatum voluptates dolore quibusdam illo! Sit
                corrupti dolore natus voluptatibus unde hic beatae fugit.
              </p>
            </div>

            <div
              className="col-md-6 col-lg-6 d-flex justify-content-center left2"
              data-aos="fade-right"
            >
              <div className="about-image-container">
                <img
                  src={IMAGES.about2}
                  alt="Organic Plant"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
