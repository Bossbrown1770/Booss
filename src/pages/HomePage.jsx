import React from 'react';
import { Link } from 'react-router-dom';
import img1 from '../assets/backgrounds/12ff2f9ca3ade038eef0700c0f127793.jpg';
import img2 from '../assets/backgrounds/783735a1692f19b7c64f106b274d7795.jpg';
import img3 from '../assets/backgrounds/4c0132ae63ddbc79bd1f4b192f81f0ca.jpg';
import galleryImg1 from '../assets/gallery/20251111_045259.jpg';
import galleryImg2 from '../assets/gallery/20251111_045322.jpg';
import galleryImg3 from '../assets/gallery/20251111_045336.jpg';
import galleryImg4 from '../assets/gallery/20251111_045353.jpg';

const HomePage = () => {
  return (
    <div className="text-center">
      <div className="jumbotron p-5 rounded-lg m-3">
        <h1 className="display-4">Welcome to DECOR by DIEULIMBO</h1>
        <div className="moving-text-banner"><p className="lead">Crafting beautiful spaces, one tile at a time. Your trusted partner for tiling, decor, and plumbing services.</p></div>
        <hr className="my-4" />
        <div className="homepage-gold-text"><p>We offer a wide range of services to transform your home or business. Explore our offerings and let us bring your vision to life.</p></div>
        <a className="btn btn-primary btn-lg" href="/services" role="button">Learn More About Our Services</a>
      </div>

      <div className="container mt-5">
        <div className="row">
          <div className="col-md-4">
            <div className="card mb-4 shadow-sm">
              <img src={img1} className="card-img-top home-card-img" alt="Tiling Services" />
              <div className="card-body">
                <h5 className="card-title">Tile Sales & Installation</h5>
                <p className="card-text">High-quality tiles and expert installation for stunning floors and walls.</p>
                <a href="/services" className="btn btn-outline-primary">View Details</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card mb-4 shadow-sm">
              <img src={img2} className="card-img-top home-card-img" alt="Decor Services" />
              <div className="card-body">
                <h5 className="card-title">Interior Decor</h5>
                <p className="card-text home-card-text">Transform your space with our creative and personalized decor solutions.</p>
                <a href="/services" className="btn btn-outline-primary">View Details</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card mb-4 shadow-sm">
              <img src={img3} className="card-img-top home-card-img" alt="Plumbing Services" />
              <div className="card-body">
                <h5 className="card-title">Plumbing Services</h5>
                <p className="card-text home-card-text">Reliable and efficient plumbing repairs, installations, and maintenance.</p>
                <a href="/services" className="btn btn-outline-primary">View Details</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5">
        <div className="row">
          <div className="col-lg-12 text-center">
            <h2 className="section-heading text-uppercase">Our Recent Work</h2>
            <h3 className="section-subheading text-muted">A glimpse into our portfolio.</h3>
          </div>
        </div>
        <div className="row">
          <div className="col-md-3 col-sm-6 mb-4">
            <div className="home-gallery-item-wrapper">
              <img src={galleryImg1} className="img-fluid home-gallery-img" alt="Gallery Image 1" />
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-4">
            <div className="home-gallery-item-wrapper">
              <img src={galleryImg2} className="img-fluid home-gallery-img" alt="Gallery Image 2" />
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-4">
            <div className="home-gallery-item-wrapper">
              <img src={galleryImg3} className="img-fluid home-gallery-img" alt="Gallery Image 3" />
            </div>
          </div>
          <div className="col-md-3 col-sm-6 mb-4">
            <div className="home-gallery-item-wrapper">
              <img src={galleryImg4} className="img-fluid home-gallery-img" alt="Gallery Image 4" />
            </div>
          </div>
        </div>
        <div className="text-center">
          <Link to="/gallery" className="btn btn-primary btn-lg">View Full Gallery</Link>
        </div>
      </div>

      <div className="container mt-5 mb-5">
        <div className="row">
            <div className="col-lg-12 text-center">
                <h2 className="section-heading text-uppercase">Our Values</h2>
                <h3 className="section-subheading">The principles that guide our work.</h3>
            </div>
        </div>
        <div className="row text-center">
            <div className="col-md-4">
                <span className="fa-stack fa-4x">
                    <i className="fas fa-circle fa-stack-2x text-primary"></i>
                    <i className="fas fa-shopping-cart fa-stack-1x fa-inverse"></i>
                </span>
                <h4 className="my-3 section-heading">Quality</h4>
                <p className="section-subheading value-text">We are committed to excellence, using only high-quality materials and meticulous craftsmanship to deliver durable and beautiful results that stand the test of time.</p>
            </div>
            <div className="col-md-4">
                <span className="fa-stack fa-4x">
                    <i className="fas fa-circle fa-stack-2x text-primary"></i>
                    <i className="fas fa-laptop fa-stack-1x fa-inverse"></i>
                </span>
                <h4 className="my-3 section-heading">Integrity</h4>
                <p className="section-subheading value-text">We believe in honest and transparent communication. We build lasting relationships with our clients based on trust, clear pricing, and a commitment to doing what's right.</p>
            </div>
            <div className="col-md-4">
                <span className="fa-stack fa-4x">
                    <i className="fas fa-circle fa-stack-2x text-primary"></i>
                    <i className="fas fa-lock fa-stack-1x fa-inverse"></i>
                </span>
                <h4 className="my-3 section-heading">Reliability</h4>
                <p className="section-subheading value-text">Your time is valuable. We pride ourselves on being dependable professionals who respect deadlines, show up on time, and deliver our services with consistency and precision.</p>
            </div>
        </div>
    </div>
    </div>
  );
};

export default HomePage;