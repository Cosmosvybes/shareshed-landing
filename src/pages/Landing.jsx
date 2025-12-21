import React from 'react';
import WaitingList from '../components/WaitingList';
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
            <a href="#marketplace">Marketplace</a>
            <a href="#ai">AI Tools <span className="badge-new">NEW</span></a>
            <a href="#waitlist" className="btn btn-primary">Join Waitlist</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="container hero-content">
          <h1>Empowering Agriculture,<br /><span className="highlight">One Connection at a Time.</span></h1>
          <p className="hero-sub">The premier "Offline-First" marketplace for tractors, seeds, and equipment. Now with AI-powered Crop Doctor.</p>
          <div className="hero-btns">
            <a href="#waitlist" className="btn btn-primary">
              Join Waiting List
            </a>
            <button className="btn btn-outline" disabled style={{ opacity: 0.7, cursor: 'not-allowed' }}>
              <span style={{ marginRight: '8px' }}>🤖</span> App Coming Soon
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
            <p>Waitlist Members</p>
          </div>
          <div className="stat-item">
            <h3>36</h3>
            <p>States Covered</p>
          </div>
          <div className="stat-item">
            <h3>100%</h3>
            <p>Verified Users</p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="section" id="features">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">The ShareShed Experience</h2>
            <p className="section-subtitle">More than just a marketplace.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="icon">🚜</div>
              <h3>Dual Marketplace</h3>
              <p>Rent tractors or buy high-quality seeds and fertilizers. One app for all your farming needs.</p>
            </div>
            <div className="feature-card">
              <div className="icon">📡</div>
              <h3>Offline-First</h3>
              <p>Works in remote farms with poor internet. Messages and bookings sync when you're back online.</p>
            </div>
            <div className="feature-card">
              <div className="icon">🔐</div>
              <h3>Secure Escrow</h3>
              <p>Trust-first payments. Renters pay, we hold the money, and Providers get paid only after safe return.</p>
            </div>
            <div className="feature-card">
              <div className="icon">🛡️</div>
              <h3>Verified Identity</h3>
              <p>Green Tick verification using NIN and Voters Card ensures you always know who you're dealing with.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Suite */}
      <section className="section bg-light" id="ai">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">AI Intelligence Suite</h2>
            <p className="section-subtitle">Smart tools to help your farm grow.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card glass-panel" style={{ background: 'white' }}>
              <div className="icon">🌿</div>
              <h3>Crop Doctor</h3>
              <p>Snap a photo of a sick plant. Our Computer Vision AI diagnoses the disease and recommends a cure instantly.</p>
            </div>
            <div className="feature-card glass-panel" style={{ background: 'white' }}>
              <div className="icon">🤖</div>
              <h3>Farmy Assistant</h3>
              <p>Your 24/7 personal chatbot expert. Context-aware and trained specifically for Nigerian agriculture.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Waiting List Section */}
      <section className="waiting-list-section" id="waitlist">
        <div className="container waiting-list-wrapper">
          <div className="waiting-list-content">
            <h2>Be the first to get access.</h2>
            <p>We are launching state-by-state. Join the waiting list to be notified when ShareShed is available in your area.
              <br /><br />
              <strong>Early adopters get ₦500 Wallet Credit!</strong>
            </p>
          </div>
          <WaitingList />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>ShareShed.</h4>
              <p>Uber for Tractors, Amazon for Seeds.</p>
            </div>
            <div className="footer-col">
              <h4>Features</h4>
              <ul>
                <li><a href="#marketplace">Marketplace</a></li>
                <li><a href="#ai">AI Tools</a></li>
                <li><a href="#features">Security</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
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
