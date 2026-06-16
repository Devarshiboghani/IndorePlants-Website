import React, { useEffect, useState } from "react";
import "./Review.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { IMAGES } from "../../assets/images";

const Review = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
      mirror: true,
    });
  }, []);

  const reviews = [
    {
      id: 1,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "JOHN DEO",
      role: "Designer",
      img: IMAGES.review1,
    },
    {
      id: 2,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "JOHN DEO",
      role: "Designer",
      img: IMAGES.review2,
    },
    {
      id: 3,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "JOHN DEO",
      role: "Designer",
      img: IMAGES.review3,
    },
    {
      id: 4,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "JANE SMITH",
      role: "Developer",
      img: IMAGES.review4,
    },
    {
      id: 5,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "MIKE LEE",
      role: "Manager",
      img: IMAGES.review1,
    },
    {
      id: 6,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "SARA KHAN",
      role: "Artist",
      img: IMAGES.review2,
    },
    {
      id: 7,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "ALEX ROY",
      role: "Consultant",
      img: IMAGES.review3,
    },
    {
      id: 8,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "PRIYA SHAH",
      role: "Architect",
      img: IMAGES.review4,
    },
    {
      id: 9,
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus dicta velit eius ut blanditiis molestias dolor magni soluta veniam, est quaerat tenetur illo tempora.",
      name: "TOM HARDY",
      role: "Photographer",
      img: IMAGES.review2,
    },
  ];

  const [active, setActive] = useState(0);

  // Group reviews into pages of 3 items each
  const getPaginatedReviews = () => {
    const pages = [];
    for (let i = 0; i < reviews.length; i += 3) {
      pages.push(reviews.slice(i, i + 3));
    }
    return pages;
  };

  const pages = getPaginatedReviews();

  return (
    <>
      <section id="review" className="review-section py-5">
        <div className="container">
          {/* Heading */}
          <div className="text-center mb-5">
            <h2 className="review-title">Customer Review</h2>
            <p className="text-secondary left" data-aos="fade-up">
              Follow instruction for more
            </p>
          </div>

          {/* Slider Component */}
          <div className="review-slider">
            <div className="review-track">
              {pages.map((reviews, pageIndex) => (
                <div className="review-slide" key={pageIndex}>
                  <div className="row g-4 justify-content-center">
                    {reviews.map((review) => (
                      <div
                        className="col-12 col-md-6 col-lg-4"
                        // className="col-md-4 col-sm-6"
                        key={review.id}
                        data-aos="zoom-in-up"
                        data-aos-delay={review.id * 100}
                      >
                        <div className="review-card h-100 d-flex flex-column justify-content-between">
                          <p className="review-text fst-italic fw-semibold">
                            {review.text}
                          </p>

                          <div className="d-flex justify-content-between align-items-center mt-3">
                            <div className="d-flex align-items-center gap-2">
                              <img
                                src={review.img}
                                alt={review.name}
                                className="review-img"
                              />
                              <div>
                                <h6 className="mb-0 review-name">
                                  {review.name}
                                </h6>
                                <small className="text-white">
                                  {review.role}
                                </small>
                              </div>
                            </div>

                            <span className="quote">"</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Dot Indicators */}
          <div className="text-center mt-5">
            {pages.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === active ? "active-dot" : ""}`}
                onClick={() => setActive(index)}
              ></span>
            ))}
          </div>

          <div className="newsletter-section">
            <div className="newsletter-box text-center">
              <h2 className="text-white mb-3">
                <span className="text-warning">Subscribe</span> to our
                newsletter
              </h2>

              <div className="d-flex justify-content-center flex-wrap gap-2">
                <input
                  type="email"
                  className="form-control w-50"
                  placeholder="Your Email Address"
                />
                <button className="btn btn-warning px-4">Subscribe ▶</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Review;
