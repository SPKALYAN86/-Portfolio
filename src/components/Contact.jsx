import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-content animate-up delay-100">
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-subtitle">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <form className="contact-form glass animate-up delay-300">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Hello..." required></textarea>
            </div>
            <button type="submit" className="btn btn-primary submit-btn">Send Message <span className="arrow">→</span></button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
