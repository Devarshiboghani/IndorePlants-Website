import React, { useEffect } from "react";
import "./Popular.css";
import { IMAGES } from "../../assets/images";
import AOS from "aos";
import "aos/dist/aos.css";

const Popular = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
      mirror: true,
    });
  }, []);

  const plants = [
    {
      id: 1,
      botanicalName: "Nephrolepis exaltata",
      name: "Boston Fern",
      rating: "★★★☆☆",
      price: "$5",
      img: IMAGES.popular1,
    },
    {
      id: 2,
      botanicalName: "Ficus elastica",
      name: "Rubber Plant",
      rating: "★★★★☆",
      price: "$5",
      img: IMAGES.popular2,
    },
    {
      id: 3,
      botanicalName: "Spathiphyllum wallisii",
      name: "Peace Lily",
      rating: "★★★☆☆",
      price: "$5",
      img: IMAGES.popular3,
    },
    {
      id: 4,
      botanicalName: "Adenium obesum",
      name: "Desert Rose",
      rating: "★★★☆☆",
      price: "$5",
      img: IMAGES.popular4,
    },
  ];

  return (
    <>
      <section id="popular" className="popular-section py-5">
        <div className="text-center pt-5 mb-5">
          <h2 className="popular-title fst-italic">Your Choice Plant</h2>
          <p className="left text-secondary" data-aos="fade-up">
            Follow instruction for more
          </p>
        </div>

        <div className="container">
          <div className="row g-4 justify-content-center">
            {plants.map((plant, index) => (
              <div
                className="col-12 col-sm-6 col-md-6 col-lg-3"
                // className="col-12 col-sm-6 col-md-4"
                key={plant.id}
                data-aos="zoom-in-up"
                data-aos-delay={index * 200}
              >
                <div className="plant-card p-5">
                  {/* Plant Image */}
                  <div className="plant-image-wrapper text-center">
                    <img
                      src={plant.img}
                      alt={plant.name}
                      className="plant-img"
                    />
                  </div>

                  {/* Plant Details */}
                  <div className="plant-info text-start">
                    <span className="botanical-name fst-italic fw-bold d-block mb-1">
                      {plant.botanicalName}
                    </span>

                    <h4 className="plant-name text-white fw-bold mb-2">
                      {plant.name}
                    </h4>

                    <div className="rating text-warning mb-4">
                      {plant.rating}
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <span className="price text-white fw-bold fs-5">
                        {plant.price}
                      </span>
                      <button className="cart-btn btn btn-warning rounded-0 p-2">
                        <i className="fa-solid fa-cart-shopping text-white"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Popular;
