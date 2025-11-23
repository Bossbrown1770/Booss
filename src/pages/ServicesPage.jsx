import React from 'react';
import decorImage from '../assets/backgrounds/29d7205762c615504b69fcb7620b4171.jpg';
import tileImage from '../assets/backgrounds/9010ce26bdf6e0dfbf4285f1a23815e3.jpg';
import plumbingImage from '../assets/backgrounds/7ddd032ed897db7f1857c8f381b588da.jpg';

const ServicesPage = () => {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Our Services</h1>

      <div className="row mb-5">
        <div className="col-md-6">
          <img src={tileImage} className="img-fluid rounded shadow-sm mb-3 service-page-img" alt="Tile Services" />
        </div>
        <div className="col-md-6">
          <div className="text-content">
            <h2>Tile Sales and Installation</h2>
            <p className="service-text">At DECOR by DIEULIMBO, we offer an extensive selection of high-quality tiles to suit every style and budget. From elegant ceramic and porcelain to luxurious marble and granite, we have the perfect tiles to enhance your space.</p>
            <p className="service-text">Our expert team provides professional tile installation services for floors, walls, bathrooms, kitchens, and outdoor areas. We ensure precise and durable installation, transforming your vision into a stunning reality.</p>
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-md-6 order-md-2">
          <img src={decorImage} className="img-fluid rounded shadow-sm mb-3 service-page-img" alt="Decor Services" />
        </div>
        <div className="col-md-6 order-md-1">
          <div className="text-content">
            <h2>Interior Decor</h2>
            <p className="service-text">Elevate your living or working environment with our bespoke interior decor services. Our experienced decorators work with you to create spaces that are not only aesthetically pleasing but also functional and reflective of your personal style.</p>
            <p className="service-text">From conceptual design to furniture selection, color schemes, lighting, and accessories, we handle every aspect of your decor project with creativity and precision. Let us help you create the ambiance you've always dreamed of.</p>
          </div>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-md-6">
          <img src={plumbingImage} className="img-fluid rounded shadow-sm mb-3 service-page-img" alt="Plumbing Services" />
        </div>
        <div className="col-md-6">
          <div className="text-content">
            <h2>Plumbing Services</h2>
            <p className="service-text">DECOR by DIEULIMBO also offers reliable and efficient plumbing services for all your residential and commercial needs. Our certified plumbers are equipped to handle everything from minor repairs to major installations, ensuring your plumbing systems run smoothly.</p>
            <p className="service-text">We provide prompt and professional service, addressing issues such as leaks, clogs, fixture installations, water heater repairs, and complete plumbing system overhauls. Trust us for quality workmanship and lasting solutions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
