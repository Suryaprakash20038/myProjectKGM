import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/HomeIdeas.css'; // Custom CSS for image styling
import '../css/Home.css'; // General styles if required

export default function HomeIdeas() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([
    '/img/colorful-pastel-minimal-interior-design.jpg',
    '/img/colorful-pastel-minimal-interior-design (1).jpg',
    '/img/elegant-black-minimal-interior-design.jpg',
    '/img/mid-century-interior-design.jpg',
    '/img/modern-minimalist-living-room-with-white-interior-natural-light.jpg',
    '/img/gray-sofa-living-room-with-free-space.jpg',
    '/img/modern-living-room-with-natural-light.jpg',
    '/img/armchair-green-living-room-with-copy-space.jpg',
    '/img/sofa-purple-living-room-with-copy-space.jpg',
    '/img/modern-living-room-with-blue-accents.jpg',
  ]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUploadedImage(imageUrl);
    }
  };

  const addToGallery = () => {
    if (uploadedImage) {
      setGalleryImages([...galleryImages, uploadedImage]);
      setUploadedImage(null); // Reset
    }
  };

  return (
    <div>
      {/* Banner Section */}
      <section
        className="banner-area relative"
        id="home"
        style={{
          backgroundImage: uploadedImage ? `url(${uploadedImage})` : `url('/img/default-banner.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="overlay overlay-bg"></div>
        <div className="container">
          <div className="row d-flex align-items-center justify-content-center">
            <div className="about-content col-lg-12 text-center">
              <h1 className="text-white">Home Ideas</h1>
              <p className="text-white link-nav">
                <Link to="/">Home</Link>
                <span className="mx-2 text-white">/</span>
                <Link to="/blog-home">Home Ideas</Link>
              </p>

              {/* Upload Section */}
              <div className="d-flex flex-column align-items-center mt-4">
                <label className="text-white mb-2">Upload your home image:</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="form-control w-auto"
                />
                {uploadedImage && (
                  <button className="btn btn-light mt-3" onClick={addToGallery}>
                    Show in Gallery
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

    

      {/* Gallery Section */}
      <div className="container py-5">
        <div className="row">
          {galleryImages.map((src, index) => (
            <div className="col-md-4 col-sm-6 mb-4" key={index}>
              <div className="card">
                <img
                  src={src}
                  alt={`Idea ${index + 1}`}
                  className="card-img-top home-ideas-img"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
