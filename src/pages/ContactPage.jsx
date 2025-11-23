import React, { useState } from 'react';
import contactBg from '../assets/backgrounds/contact-bg.jpg';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const whatsappMessage = `Name: ${name}%0AEmail: ${email}%0ASubject: ${subject}%0AMessage: ${message}`;
    const whatsappUrl = `https://wa.me/237672082423?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="contact-page-container" style={{ backgroundImage: `url(${contactBg})` }}>
      <div className="overlay"></div>
      <div className="container content-container">
        <h1 className="text-center mb-5">Get in Touch</h1>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="contact-card p-5 shadow-lg rounded">
              <p className="lead text-center mb-4">We'd love to hear from you! Send us a message or connect with us through our social channels.</p>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input type="text" className="form-control" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <input type="text" className="form-control" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" name="message" rows="5" placeholder="Your Message" value={formData.message} onChange={handleChange}></textarea>
                </div>
                <div className="text-center">
                  <button type="submit" className="btn btn-primary btn-lg">Send Message</button>
                </div>
              </form>

              <hr className="my-5 border-light" />

              <div className="row text-center">
                <div className="col-md-6 mb-4">
                  <h4><i className="fas fa-envelope me-2"></i> Email:</h4>
                  <p>pouncebig@gmail.com</p>
                </div>
                <div className="col-md-6 mb-4">
                  <h4><i className="fas fa-phone me-2"></i> Phone:</h4>
                  <p>+237 672082423</p>
                </div>
              </div>

              <h4 className="text-center mt-4">Follow Us:</h4>
              <div className="d-flex justify-content-center mt-3">
                <a href="https://www.facebook.com/guye.dieubrown" className="social-icon mx-2" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
                <a href="https://wa.me/237672082423" className="social-icon mx-2" target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
