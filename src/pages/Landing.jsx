import React from 'react';
import '../App.css';

const Landing = () => {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">ShareShed<span className="dot">.</span></div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how">How it Works</a>
            <a href="#download" className="btn btn-primary">Download App</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="container hero-content">
          <h1>Farming Equipment<br /><span className="highlight">Right inside your pocket.</span></h1>
          <p className="hero-sub">The premium peer-to-peer marketplace app. Access machinery or monetize your assets directly from your phone.</p>
          <div className="hero-btns">
            <a href="#" className="btn btn-primary">
              <span style={{ marginRight: '8px' }}>🤖</span> Android
            </a>
            <button className="btn btn-outline" disabled style={{ opacity: 0.7, cursor: 'not-allowed' }}>
              <span style={{ marginRight: '8px' }}>🍎</span> iOS
            </button>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </header>

      {/* Stats / Trust Banner */}
      <section className="stats-banner">
        <div className="container stats-grid">
          <div className="stat-item">
            <h3>500+</h3>
            <p>App Downloads</p>
          </div>
          <div className="stat-item">
            <h3>1,200+</h3>
            <p>Equipment Listed</p>
          </div>
          <div className="stat-item">
            <h3>4.8/5</h3>
            <p>User Rating</p>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="section" id="features">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">The Future of Farming</h2>
            <p className="section-subtitle">All the tools you need, now in an app.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="icon">📱</div>
              <h3>Mobile First</h3>
              <p>Rent tractors and manage bookings on the go. Our app is designed for the field, not just the office.</p>
            </div>
            <div className="feature-card">
              <div className="icon">💰</div>
              <h3>Monetize Assets</h3>
              <p>Snap a photo, set a price, and list your idle equipment in minutes directly from your mobile device.</p>
            </div>
            <div className="feature-card">
              <div className="icon">🔔</div>
              <h3>Real-time Alerts</h3>
              <p>Get instant push notifications for booking requests, messages, and payments. Never miss an opportunity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section bg-light" id="how">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Secure. Transparent. Simple.</p>
          </div>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h4>Download & Sign Up</h4>
              <p>Get the app and verify your identity securely with your NIN or ID card.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h4>Browse or List</h4>
              <p>Find the equipment you need nearby, or list your own to start earning.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h4>Book & Grow</h4>
              <p>Secure payments via Paystack, instant booking management, and verified returns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section" id="download">
        <div className="container cta-content">
          <h2>Get ShareShed Mobile</h2>
          <p>Join thousands of farmers and owners revolutionizing agriculture in Nigeria.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="btn btn-primary btn-lg">
              <span style={{ marginRight: '8px' }}>🤖</span> Android
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>ShareShed.</h4>
              <p>Empowering agriculture through technology and shared economy.</p>
            </div>
            <div className="footer-col">
              <h4>App</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#how">How it Works</a></li>
                <li><a href="#download">Download</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <p>support@shareshed.ng</p>
              <p>Lagos, Nigeria</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 ShareShed. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
