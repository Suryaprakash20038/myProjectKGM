import React from 'react';
import '../css/BrandCarousel.css'; // Keep or replace with simplified CSS

export default function Brand() {
  return (
    <section className="brands-area pb-60 pt-60">
      <div className="container">
        <div className="brand-wrap">
          <div className="row align-items-center justify-content-between brand-fixed">
            <div className="col-auto single-brand"><a href="#"><img className="mx-auto" src="/img/l1.png" alt="Brand 1" /></a></div>
            <div className="col-auto single-brand"><a href="#"><img className="mx-auto" src="/img/l2.png" alt="Brand 2" /></a></div>
            <div className="col-auto single-brand"><a href="#"><img className="mx-auto" src="/img/l3.png" alt="Brand 3" /></a></div>
            <div className="col-auto single-brand"><a href="#"><img className="mx-auto" src="/img/l4.png" alt="Brand 4" /></a></div>
            <div className="col-auto single-brand"><a href="#"><img className="mx-auto" src="/img/l5.png" alt="Brand 5" /></a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
