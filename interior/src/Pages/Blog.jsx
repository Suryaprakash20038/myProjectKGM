import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '../css/Blog.css';

import { Navigation, Pagination } from 'swiper/modules';

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      image: '/img/b1.jpg',
      title: 'Low Cost Advertising',
      description: 'Acres of Diamonds… you’ve read the famous story, or at least had it related to you. A farmer.',
      date: '31st January,2018',
      tags: ['Travel', 'Life Style'],
    },
    {
      id: 2,
      image: '/img/b2.jpg',
      title: 'Creative Outdoor Ads',
      description: 'Acres of Diamonds… you’ve read the famous story, or at least had it related to you. A farmer.',
      date: '31st January,2018',
      tags: ['Travel', 'Life Style'],
    },
    {
      id: 3,
      image: '/img/b3.jpg',
      title: "It's Classified How To Utilize Free",
      description: 'Acres of Diamonds… you’ve read the famous story, or at least had it related to you. A farmer.',
      date: '31st January,2018',
      tags: ['Travel', 'Life Style'],
    },
    {
      id: 4,
      image: '/img/b1.jpg',
      title: 'Low Cost Advertising',
      description: 'Acres of Diamonds… you’ve read the famous story, or at least had it related to you. A farmer.',
      date: '31st January,2018',
      tags: ['Travel', 'Life Style'],
    },
    {
      id: 5,
      image: '/img/b2.jpg',
      title: 'Creative Outdoor Ads',
      description: 'Acres of Diamonds… you’ve read the famous story, or at least had it related to you. A farmer.',
      date: '31st January,2018',
      tags: ['Travel', 'Life Style'],
    },
    {
      id: 6,
      image: '/img/b3.jpg',
      title: "It's Classified How To Utilize Free",
      description: 'Acres of Diamonds… you’ve read the famous story, or at least had it related to you. A farmer.',
      date: '31st January,2018',
      tags: ['Travel', 'Life Style'],
    },
  ];

  return (
    <section className="blog-area section-gap">
      <div className="container">
        <div className="text-center mb-5">
          <h2>Ongoing Exhibitions from the scratch</h2>
          <p>Who are in extremely love with eco friendly system.</p>
        </div>

        <Swiper
          slidesPerView={3}
          spaceBetween={30}
         
          pagination={{ clickable: true }}
          modules={[Pagination]}
          breakpoints={{
            1024: { slidesPerView: 3 },
            768: { slidesPerView: 2 },
            320: { slidesPerView: 1 },
          }}
        >
          {blogPosts.map((post) => (
            <SwiperSlide key={post.id}>
              <div className="single-blog-post item">
                <div className="thumb">
                  <img className="img-fluid" src={post.image} alt={post.title} />
                </div>
                <div className="details">
                  <div className="tags">
                    {post.tags.map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                 
                    <h4 className="title">{post.title}</h4>
                  
                  <p>{post.description}</p>
                  <h6 className="date">{post.date}</h6>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
