import React from 'react';
import aboutBg from '../assets/backgrounds/IMG-20251118-WA0049.jpg';

const AboutPage = () => {
  return (
    <div className="about-page-container">
      <div className="container mt-4">
        <h1 className="text-center mb-4" style={{color: 'white'}}>About DECOR by DIEULIMBO</h1>
        <div className="row about-row align-items-center">
          <div className="col-md-6">
            <img src={aboutBg} className="img-fluid rounded shadow-sm about-page-img" alt="About Us" />
          </div>
          <div className="col-md-6">
            <div className="text-content about-text-content">
              <p className="about-text">Welcome to DECOR by DIEULIMBO, where we believe in transforming spaces into works of art. With years of experience in the industry, we are dedicated to providing top-notch services in tiling, interior decor, and plumbing to both residential and commercial clients.</p>
              <p className="about-text">Our mission is to deliver exceptional craftsmanship, innovative design, and reliable service. We pride ourselves on our attention to detail, commitment to quality, and passion for creating beautiful and functional environments.</p>
              <p className="about-text">Whether you're looking to refresh a single room or undertake a complete renovation, our team of skilled professionals is here to guide you every step of the way. We work closely with our clients to understand their vision and bring it to life with precision and creativity.</p>
              <h3 className="about-text black-heading">Why Choose Us?</h3>
              <ul>
                <li className="list-text-white"><strong className="list-heading-black">Quality Craftsmanship:</strong> We use only the best materials and employ skilled artisans to ensure lasting beauty and durability.</li>
                <li className="list-text-white"><strong className="list-heading-black">Customer-Centric Approach:</strong> Your satisfaction is our priority. We listen to your needs and tailor our services to exceed your expectations.</li>
                <li className="list-text-white"><strong className="list-heading-black">Comprehensive Services:</strong> From the foundation of tiling to the finishing touches of decor and essential plumbing, we cover all your needs.</li>
                <li className="list-text-white"><strong className="list-heading-black">Experienced Professionals:</strong> Our team comprises experienced and dedicated individuals passionate about their work.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
