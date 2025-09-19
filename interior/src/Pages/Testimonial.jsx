// TestimonialSection.jsx
import React from 'react';
import '../css/Test.css'; // Optional if you have custom styles

export default function TestimonialSection() {
  return (
    <>
      {/* Testimonial Area */}
      <section className="testimonial-area pt-5">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="menu-content pb-4 col-lg-8">
              <div className="title text-center">
                <h1>Testimonial from our Clients</h1>
                <p>Who are in extremely love with eco friendly system.</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="active-testimonial-carusel d-flex flex-wrap gap-4 justify-content-center">
              {/* Testimonial Item 1 */}
              <div className="single-testimonial item d-flex flex-row">
                <div className="thumb">
                  <img className="img-fluid" src="/img/elements/user1.png" alt="User 1" />
                </div>
                <div className="desc">
                  <p>
                    Accessories Here you can find the best computer accessory for your laptop, monitor, printer, scanner, speaker, projector, hardware.
                  </p>
                  <h4>Mark Alviro Wiens</h4>
                  <div className="star">
                    <span className="fa fa-star checked"></span>
                    <span className="fa fa-star checked"></span>
                    <span className="fa fa-star checked"></span>
                    <span className="fa fa-star checked"></span>
                    <span className="fa fa-star"></span>
                  </div>
                </div>
              </div>
              {/* Testimonial Item 2 */}
              <div className="single-testimonial item d-flex flex-row">
                <div className="thumb">
                  <img className="img-fluid" src="/img/elements/user2.png" alt="User 2" />
                </div>
                <div className="desc">
                  <p>
                    Hypnosis quit smoking methods maintain caused quite world over the last two decades. There is a lot of argument pertaining to
                  </p>
                  <h4>Lina Harrington</h4>
                  <div className="star">
                    <span className="fa fa-star checked"></span>
                    <span className="fa fa-star checked"></span>
                    <span className="fa fa-star checked"></span>
                    <span className="fa fa-star"></span>
                    <span className="fa fa-star"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <div className="auto-container">
      <section className="callto-action-area pt-5">
        <div className="auto-container">
          <div className="row justify-content-center">
            <div className="callto-action-wrap col-lg-12 relative">
              <div className="content text-center">
                <h1>
                  Looking for a <br />
                  quality and affordable interior design?
                </h1>
                <p>
                  Inappropriate behavior is often laughed off as “boys will be boys,” women face higher conduct standards especially in the workplace.
                </p>
                <a href="/Projects" className="primary-btn text-uppercase">Request quote now</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
