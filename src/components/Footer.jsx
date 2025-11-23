import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container p-4">
        <div className="row">
          <div className="col-lg-6 col-md-12 mb-4 mb-md-0">
            <h5 className="text-uppercase">DECOR by DIEULIMBO</h5>
            <p>
              Designing the Future of Your Space.
            </p>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Contact</h5>
            <div className="contact-info">
              <p><i className="fas fa-envelope me-3"></i> <a href="mailto:pouncebig@gmail.com" className="footer-link">pouncebig@gmail.com</a></p>
              <p><i className="fas fa-phone me-3"></i> <a href="tel:+237672082423" className="footer-link">+237 672082423</a></p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
            <h5 className="text-uppercase">Social Media</h5>
            <ul className="footer-social-icons">
              <li>
                <a href="https://www.facebook.com/guye.dieubrown" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
              </li>
              <li>
                <a href="https://wa.me/237672082423" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i></a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © 2025 DECOR by DIEULIMBO. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;