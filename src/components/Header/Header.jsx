import React from "react";
import "./Header.css";
import { IMAGES } from "../../assets/images";
import {
  FaTruck,
  FaHeadphonesAlt,
  FaSeedling,
  FaDollarSign,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Header = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
      mirror: true,
      offset: 100,
    });
  }, []);

  return (
    <>
      <header className="hero-section">
        <nav className="navbar navbar-expand-lg navbar-dark bg-transparent py-4">
          <div className="container">
            <a className="navbar-brand fw-bold text-white" href="#">
              IndorePlants
            </a>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto gap-4 align-items-center">
                <li className="nav-item">
                  <a
                    className="nav-link active text-warning fw-semibold"
                    href="#home"
                  >
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="#about">
                    About
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="#popular">
                    Popular
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="#review">
                    Review
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Hero Content Section */}
        <div className="container hero-content mt-5">
          <div className="row align-items-center">
            {/* Left Text Content */}
            <div
              className="hero-content col-lg-6 text-white"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              <h1 className="display-4 fw-bold lh-sm mb-3">
                <span className="text-warning">Plants</span> make a{" "}
                <br className="tablet-break" />
                positive <span className="text-warning">impact</span> on{" "}
                <br className="tablet-break-1" /> your enviroment
              </h1>
              <p className="text-secondary mb-4 fs-5">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Distinctio fugiat eveniet, reprehenderit veritatis aut explicabo
                voluptatum ullam itaque tenetur numquam!
              </p>

              <div className="d-flex align-items-center gap-4 flex-wrap mb-4">
                <button className="btn btn-warning px-4 py-2 rounded-pill text-dark fw-bold shadow">
                  Shop Now
                </button>
                <button className="btn btn-outline-light px-4 py-2 rounded-pill">
                  Know More
                </button>
              </div>

              <p className="text-secondary fst-italic mb-4">
                You will get 30-days free trial.
              </p>

              <div className="d-flex gap-4 fs-4 mb-4">
                <a href="#" className="text-white text-decoration-none">
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a href="#" className="text-white text-decoration-none">
                  <i className="fa-brands fa-twitter"></i>
                </a>
                <a href="#" className="text-white text-decoration-none">
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a href="#" className="text-white text-decoration-none">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            {/* Right Image Content */}
            <div
              className="hero-content1 col-lg-6 d-flex justify-content-center mt-4 mt-lg-0"
              data-aos="fade-left"
            >
              <img
                src={IMAGES.home}
                alt="Plant"
                className="img-fluid rounded-circle shadow-lg"
                style={{ width: "400px", height: "400px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </header>

      <section className="features-section py-5">
        <div className="container">
          <div className="row g-4">
            {/* Card 1 */}
            <div className="col-lg-3 col-md-6">
              <div
                className="feature-card text-center p-4"
                data-aos="zoom-in-up"
                data-aos-delay="100"
              >
                <FaTruck className="icon mb-3" />
                <h5>Fast Delivery</h5>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-lg-3 col-md-6">
              <div
                className="feature-card text-center p-4"
                data-aos="zoom-in-up"
                data-aos-delay="200"
              >
                <FaHeadphonesAlt className="icon mb-3" />
                <h5>Great Customer Service</h5>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-lg-3 col-md-6">
              <div
                className="feature-card text-center p-4"
                data-aos="zoom-in-up"
                data-aos-delay="300"
              >
                <FaSeedling className="icon mb-3" />
                <h5>Original Plants</h5>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="col-lg-3 col-md-6">
              <div
                className="feature-card text-center p-4"
                data-aos="zoom-in-up"
                data-aos-delay="400"
              >
                <FaDollarSign className="icon mb-3" />
                <h5>Affordable Price</h5>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
