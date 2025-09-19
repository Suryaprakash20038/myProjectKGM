import React from "react";
import "../css/About.css";
import "../css/Home.css";
import Testimonial from './Testimonial';
import Blog from './Blog';
import Brand from './Brand';

export default function About() {
  return (
    <>
      {/* Banner Section */}
      <section className="banner-area relative" id="home">
        <div className="overlay overlay-bg"></div>
        <div className="container">
          <div className="row d-flex align-items-center justify-content-center">
            <div className="about-content col-lg-12">
              <h1 className="text-white">About Us</h1>
              <p className="text-white link-nav">
                <a href="/">Home </a> <span className="lnr lnr-arrow-right"></span> <a href="/about"> About Us</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Video Section */}
           <section className="about-video-area section-gap">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 about-video-left">
              <h6 className="text-uppercase">Brand new app to blow your mind</h6>
              <h1>We’ve made a life <br /> that will change you</h1>
              <p><span>We are here to listen from you deliver excellence</span></p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim.
              </p>
              <a className="primary-btn mt-30" href="#">Get Started Now</a>
            </div>
            <div className="col-lg-6 about-video-right d-flex justify-content-center align-items-center">
              <div className="overlay overlay-bg"></div>
              <a className="play-btn" href="https://www.youtube.com/watch?v=zKuFP-WS9As">
                <img className="img-fluid" src="/img/play-btn.png" alt="Play Button" />
              </a>
            </div>
          </div>
        </div>
      </section>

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
     
           {/* Testimonial Section */}
           <Testimonial/>
         <Blog/>
         <Brand/>
    </>
  );
}

