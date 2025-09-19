import React from 'react';
import '../css/Services.css';
import '../css/Home.css';
import Testimonial from './Testimonial';
import Blog from './Blog';
import Brand from './Brand';

const services = [
  {
    title: 'Interior Design',
    description:
      'Sony laptops are among the most well known laptops on today’s market. Sony is a name that over time has established itself as creating a solid product.',
  },
  {
    title: 'Architecture Design',
    description:
      'Computer users and programmers have become so accustomed to using Windows, even for the changing capabilities and the appearances of the graphical.',
  },
  {
    title: 'Concept Design',
    description:
      'Can you imagine what we will be downloading in another twenty years? I mean who would have ever thought that you could record sound.',
  },
];



export default function ServicesPage() {
  return (
    <div className="services-page">
      {/* Banner Section */}
      <section className="banner-area">
        <div className="overlay-bg"></div>
        <div className="container">
          <div className="row d-flex align-items-end justify-content-center">
            <div className="about-content col-lg-12 text-center">
              <h1 className="text-white">Services</h1>
              <p className="text-white link-nav">
                <a href="/">Home</a> <span className="lnr lnr-arrow-right"></span> <a href="/services"> Services</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Section */}
      <section className="service-area section-gap">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-12 pb-50 header-text text-center">
              <h1 className="mb-10">What we offer to our clients</h1>
              <p>Who are in extremely love with eco friendly system.</p>
            </div>
          </div>
          <div className="row">
            {services.map(({ title, description }, index) => (
              <div className="col-lg-4" key={index}>
                <div className="single-service">
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="text-center mb-5">
            <h2>Some Features that Made us Unique</h2>
            <p>Who are in extremely love with eco friendly system.</p>
          </div>
          <div className="features-grid">
            {[
              { icon: '👤', title: 'Expert Technicians', desc: 'Computer users and programmers have become so accustomed to using Windows, even for the changing.' },
              { icon: '📄', title: 'Professional Service', desc: 'Finding the perfect learning tool for Flash is a daunting task to any novice web developer. One can find help.' },
              { icon: '📞', title: 'Great Support', desc: 'While most people enjoy casino ambling, sports betting, lottery and bingo playing for the fun and excitement.' },
              { icon: '🚀', title: 'Technical Skills', desc: 'The moment you think of buying a Web Hosting Plan, you know one thing – So many choices, which one to choose.' },
              { icon: '💎', title: 'Highly Recommended', desc: 'Many conventional colleges and universities are now offering online DVD repair courses, which are the exact same.' },
              { icon: '💬', title: 'Positive Reviews', desc: 'So you have your new digital camera and clicking away to glory anything and everything in sight. Now you want.' },
            ].map((item, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon">{item.icon}</div>
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonial />
      <Blog />
      <Brand />
    </div>
  );
}