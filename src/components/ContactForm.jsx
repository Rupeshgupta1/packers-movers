import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', service: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, service } = formData;
    if (!name.trim()) { setStatus('Please enter your name'); return; }
    if (!phone.trim() || phone.length < 8) { setStatus('Enter a valid phone number (min 8 digits)'); return; }
    if (!service) { setStatus('Please select a service'); return; }

    // Store enquiry in localStorage (mock backend)
    const enquiries = JSON.parse(localStorage.getItem('swiftmove_enquiries') || '[]');
    enquiries.push({ id: Date.now(), name, phone, service, date: new Date().toISOString() });
    localStorage.setItem('swiftmove_enquiries', JSON.stringify(enquiries));

    setStatus(`✅ Thank you ${name}! Your enquiry has been recorded. We'll contact you soon.`);
    setFormData({ name: '', phone: '', service: '' });
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Let's Move Together</h3>
            <p>Reach out to our relocation experts. We respond within 30 minutes and offer free estimates.</p>
            <div className="info-detail"><i className="fas fa-phone-alt"></i> +91 98765 43210</div>
            <div className="info-detail"><i className="fas fa-envelope"></i> hello@swiftmove.in</div>
            <div className="info-detail"><i className="fas fa-map-marker-alt"></i> Mumbai | Delhi | Bengaluru</div>
          </div>
          <div className="contact-form">
            <h3>Request a callback</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Full Name *</label><input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Rohan Sharma" /></div>
              <div className="form-group"><label>Phone Number *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" /></div>
              <div className="form-group"><label>Select Service *</label><select name="service" value={formData.service} onChange={handleChange}><option value="">-- Choose a service --</option><option value="Residential Moving">🏠 Residential Moving</option><option value="Commercial Relocation">🏢 Commercial Relocation</option><option value="Packing & Storage">📦 Packing & Storage</option></select></div>
              <button type="submit" className="btn-submit">Get Instant Quote <i className="fas fa-paper-plane"></i></button>
              {status && <div className="form-message">{status}</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;