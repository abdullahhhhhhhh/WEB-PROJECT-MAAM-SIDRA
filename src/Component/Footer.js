import React, { useState } from 'react';
import './Home.css'; // Import the updated CSS file

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscriptionMessage, setSubscriptionMessage] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      setSubscriptionMessage('Please enter your email address');
      return;
    }
    
    if (!emailRegex.test(email)) {
      setSubscriptionMessage('Please enter a valid email address');
      return;
    }
    
    // Simulate subscription (in a real app, you'd send this to a backend)
    setSubscriptionMessage('Thank you for subscribing! Check your email for confirmation.');
    setIsSubscribed(true);
    setEmail('');
    
    // Clear message after 5 seconds
    setTimeout(() => {
      setSubscriptionMessage('');
      setIsSubscribed(false);
    }, 5000);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
           
            <li><a href="https://newmonkeystudio.com/about" target='_blank' rel="noopener noreferrer">About Us</a></li>
            <li><a href="http://newmonkeystudio.com/" target='_blank' rel="noopener noreferrer">Contact Us</a></li>
            <li><a href="https://controlmonkey.io/privacy-policy/" target='_blank' rel="noopener noreferrer"> Privacy Policy</a></li>
            <li><a href="https://www.contactmonkey.com/terms-service" target='_blank' rel="noopener noreferrer">Terms of Service</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-media">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p className="contact-detail">
             <a href="mailto:info@example.com"> Email: NewsMonkey @gmail.com</a>
          </p>
          <p className="contact-detail">
           <a href="tel:+1234567890"> Phone: +123 456 7890</a>
          </p>
        </div>

        <div className="footer-section">
          <h4>Subscribe</h4>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                borderBottom: isSubscribed ? '2px solid #28a745' : '2px solid #007bff'
              }}
            />
            <button type="submit" style={{
              backgroundColor: isSubscribed ? '#28a745' : '#007bff'
            }}>
              {isSubscribed ? '✓ Subscribed' : 'Subscribe'}
            </button>
            {subscriptionMessage && (
              <p style={{
                marginTop: '10px',
                fontSize: '14px',
                color: isSubscribed ? '#28a745' : '#ff6b6b'
              }}>
                {subscriptionMessage}
              </p>
            )}
          </form>
        </div>
      </div>
      <div className="footer-copy">
        &copy; {new Date().getFullYear()} NewsMonkey. All rights reserved.
      </div>
    </footer>
  );
}
