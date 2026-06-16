import React, { useEffect } from "react";
import "./Footer.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Footer = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <>
      <footer className="footer py-5">
        <div className="container" data-aos="fade-up">
          <div className="d-flex align-items-center mb-4">
            <hr className="flex-grow-1" />
            <div className="px-3 d-flex gap-3" data-aos="zoom-in-down">
              <i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-twitter"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-linkedin-in"></i>
            </div>
            <hr className="flex-grow-1" />
          </div>

          {/* Footer Content */}
          <div className="row text-center text-md-start">
            <div className="col-12 col-sm-6 col-lg-3 mb-4">
              <h3 className="fw-bold">IndorePlants.</h3>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 mb-4">
              <h5>Quick Link</h5>
              <ul className="list-unstyled">
                <li>
                  <a href="#">Plants</a>
                </li>
                <li>
                  <a href="#">Flowers</a>
                </li>
                <li>
                  <a href="#">Gardening</a>
                </li>
                <li>
                  <a href="#">Seeds</a>
                </li>
                <li>
                  <a href="#">Shipping</a>
                </li>
              </ul>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 mb-4">
              <h5>Popular Services</h5>
              <ul className="list-unstyled">
                <li>
                  <a href="#">Tree Planting</a>
                </li>
                <li>
                  <a href="#">Grass Cutting</a>
                </li>
                <li>
                  <a href="#">Weeds Control</a>
                </li>
                <li>
                  <a href="#">Project</a>
                </li>
              </ul>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 mb-4">
              <h5>Contact Us</h5>
              <p>+88 333 78 901</p>
              <p>lightcodecamp@gmail.com</p>
              <p>1234 Tailwind Ave, CSS City, Webland 56789, USA</p>
            </div>
          </div>

          <div
            className="text-center pt-2"
            data-aos="fade-up"
            data-aos-delay="800"
          >
            <p className="text-center border-top pt-2">
              &copy; 2024 IndorePlants. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
