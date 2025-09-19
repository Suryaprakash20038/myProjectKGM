import React from "react";
import { Link } from "react-router-dom";
import Testimonial from "./Testimonial";
import Blog from "./Blog";
import Brand from "./Brand";
import "../css/Projects.css";
import '../css/Home.css';

export default function Banner() {
  return (
    <>
      <section className="banner-area relative" id="home">
        <div className="overlay overlay-bg"></div>
        <div className="container">
          <div className="row d-flex align-items-center justify-content-center">
            <div className="about-content col-lg-12 text-center">
              <h1 className="text-white">Projects</h1>
              <p className="text-white link-nav">
                <a href="/">Home </a>
                <span className="lnr lnr-arrow-right"></span>
                <a href="/projects"> Projects</a>
              </p>
            </div>
          </div>
        </div>
      </section>

         <section className="gallery-area pb-5 bg-light">
           <div className="container">
             <div className="text-center mb-5">
               <h2>Our Recent Works may impress you</h2>
               <p>Who are in extremely love with eco friendly system.</p>
             </div>
             <div className="row">
               <div className="col-md-8 mb-4">
                 <div className="position-relative">
                   <img src="/img/g1.jpg" alt="Gallery 1" className="img-fluid rounded" />
                   <div className="gallery-overlay">
                     <h5 className="text-white">Lavender ambient interior</h5>
                     <Link to="/project-details" className="btn btn-sm btn-outline-light mt-2">More Details</Link>
                   </div>
                 </div>
               </div>
               <div className="col-md-4 mb-4">
                 <div className="position-relative">
                   <img src="/img/g2.jpg" alt="Gallery 2" className="img-fluid rounded" />
                   <div className="gallery-overlayed">
                     <h5 className="text-white">Ambient interior</h5>
                     <Link to="/project-details" className="btn btn-sm btn-outline-light mt-2">More Details</Link>
                   </div>
                 </div>
               </div>
   
               <div className="col-md-4 mb-4">
                 <div className="position-relative">
                   <img src="/img/g3.jpg" alt="Gallery 3" className="img-fluid rounded" />
                   <div className="gallery-overlayed">
                     <h5 className="text-white">Ambient interior</h5>
                     <Link to="/project-details" className="btn btn-sm btn-outline-light mt-2">More Details</Link>
                   </div>
                 </div>
               </div>
               <div className="col-md-8 mb-4">
                 <div className="position-relative">
                   <img src="/img/g4.jpg" alt="Gallery 4" className="img-fluid rounded" />
                   <div className="gallery-overlay">
                     <h5 className="text-white">Lavender ambient interior</h5>
                     <Link to="/project-details" className="btn btn-sm btn-outline-light mt-2">More Details</Link>
                   </div>
                 </div>
               </div>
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
    </>
  );
}
