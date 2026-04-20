import React from 'react';

export default function App() {
  return (
    <>
      {/* NAV */}
      <nav>
        <a className="nav-logo" href="#">NGFC</a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="https://drive.google.com/drive/folders/1zPhY5I2gxiLjBLnqASZWEKp2u2dl0eca?usp=sharing" target="_blank" rel="noreferrer">Catalogue</a>
          <a href="#buy">Buy Online</a>
          <a href="#enquiry">Enquiry</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-ornament"></div>
        <p className="hero-eyebrow">Est. New Golden Furnishers Co.</p>
        <h1 className="hero-title">Crafted for<br/><em>Spaces That Matter</em></h1>
        <p className="hero-sub">Premium quality furnishings built to endure — for schools, institutions, and homes that deserve the finest.</p>
        <div className="hero-divider"></div>
        <div className="hero-ctas">
          <a href="https://drive.google.com/drive/folders/1zPhY5I2gxiLjBLnqASZWEKp2u2dl0eca?usp=sharing" target="_blank" rel="noreferrer" className="btn-gold">View Catalogue</a>
          <a href="#enquiry" className="btn-outline">Place an Enquiry</a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <span className="section-eyebrow">Who We Are</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>The <em>Golden</em> Standard<br/>in Furnishing</h2>
              <div className="sep" style={{ margin: '20px 0 28px' }}></div>
              <p>New Golden Furnishers Co. (NGFC) has been a trusted name in quality furniture and institutional furnishings. We specialize in durable, elegant solutions designed for <strong>schools, colleges, and professional spaces</strong>.</p>
              <p>Every piece we craft reflects a commitment to quality materials, precise manufacturing, and thoughtful design — furniture that lasts generations and enhances every environment it enters.</p>
              <p>From <strong>bulk school orders</strong> to curated home collections, NGFC delivers excellence at every scale.</p>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-num">500+</div>
                <div className="stat-label">Schools Served</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">10K+</div>
                <div className="stat-label">Units Delivered</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">100%</div>
                <div className="stat-label">Quality Assured</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">Pan</div>
                <div className="stat-label">India Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK LINKS & CATALOGUE */}
      <section className="links-section" id="catalogue">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Explore NGFC</span>
            <h2 className="section-title">Everything You <em>Need</em></h2>
            <div className="sep"></div>
          </div>

          <div style={{ marginBottom: '60px', width: '100%', height: '600px', border: '1px solid var(--border)', background: 'var(--white)' }}>
            <iframe 
              src="https://drive.google.com/embeddedfolderview?id=1zPhY5I2gxiLjBLnqASZWEKp2u2dl0eca#grid" 
              width="100%" 
              height="100%" 
              style={{ border: 'none' }}
              title="Product Catalogue"
            ></iframe>
          </div>

          <div className="links-grid">
            <a href="https://drive.google.com/drive/folders/1zPhY5I2gxiLjBLnqASZWEKp2u2dl0eca?usp=sharing" target="_blank" rel="noreferrer" className="link-card">
              <span className="link-icon">📂</span>
              <div className="link-title">Product Catalogue</div>
              <p className="link-desc">Browse our full range of furniture collections, specifications and pricing.</p>
              <span className="link-arrow">Open Catalogue →</span>
            </a>
            <a href="https://share.google/nKTg7gVXtUH84OzNm" target="_blank" rel="noreferrer" className="link-card">
              <span className="link-icon">📍</span>
              <div className="link-title">Visit Our Store</div>
              <p className="link-desc">Find us on the map. Come see our showroom and experience the quality in person.</p>
              <span className="link-arrow">Get Directions →</span>
            </a>
            <a href="https://share.google/o35PptZG3X7ursBGA" target="_blank" rel="noreferrer" className="link-card">
              <span className="link-icon">🎬</span>
              <div className="link-title">Fitting Videos</div>
              <p className="link-desc">Step-by-step assembly and fitting guides for all our furniture products on YouTube.</p>
              <span className="link-arrow">Watch Videos →</span>
            </a>
            <a href="https://share.google/Uwz7XrcaYoBmzHOG2" target="_blank" rel="noreferrer" className="link-card">
              <span className="link-icon">⭐</span>
              <div className="link-title">Customer Feedback</div>
              <p className="link-desc">See what our clients say — and share your own experience with NGFC.</p>
              <span className="link-arrow">Leave a Review →</span>
            </a>
          </div>
        </div>
      </section>

      {/* MARKETPLACE */}
      <section className="marketplace" id="buy">
        <div className="container">
          <div className="market-inner">
            <div className="market-text">
              <span className="section-eyebrow">Shop Online</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>Buy on <em>Amazon</em><br/>& Flipkart</h2>
              <div className="sep" style={{ margin: '20px 0 0' }}></div>
              <p>Shop our curated range on India's biggest marketplaces. Doorstep delivery, easy returns, and trusted ratings across thousands of orders.</p>
            </div>
            <div className="market-btns">
              <a href="https://tinyurl.com/2vjzs49y" target="_blank" rel="noreferrer" className="market-btn">
                <span className="market-btn-icon">🛒</span>
                Shop on Amazon
              </a>
              <a href="https://tinyurl.com/bpwn8vwm" target="_blank" rel="noreferrer" className="market-btn">
                <span className="market-btn-icon">🛍️</span>
                Shop on Flipkart
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL */}
      <section className="social-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Follow Along</span>
            <h2 className="section-title">We're on <em>Social</em></h2>
            <div className="sep"></div>
          </div>
          <div className="social-inner">
            <a href="https://www.instagram.com/ngfc.furnitures?igsh=MXJvamJyYWx1cjJwNQ%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="social-btn">
              <span className="social-icon">📸</span>
              @ngfc.furnitures on Instagram
            </a>
            <a href="#" className="social-btn">
              <span className="social-icon">📘</span>
              NGFC on Facebook
            </a>
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section className="enquiry" id="enquiry">
        <div className="container">
          <div className="enquiry-grid">
            <div className="enquiry-info">
              <span className="section-eyebrow">Get in Touch</span>
              <h2 className="section-title" style={{ textAlign: 'left' }}>Place Your <em>Enquiry</em></h2>
              <div className="sep" style={{ margin: '20px 0 0' }}></div>
              <p>Whether you're ordering for a school, institution, or your home — we'd love to hear from you. Fill in the form and our team will reach out promptly.</p>
              <div className="contact-items">
                <div className="contact-item">
                  <span className="contact-item-icon">📂</span>
                  <div className="contact-item-text">
                    <strong>Product Catalogue</strong>
                    Available on Google Drive — all specs & pricing included.
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-item-icon">📍</span>
                  <div className="contact-item-text">
                    <strong>Showroom Location</strong>
                    New Golden Furnishers Co. — See map for exact address.
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-item-icon">🚚</span>
                  <div className="contact-item-text">
                    <strong>Bulk Orders Welcome</strong>
                    We handle large institutional and school orders with ease.
                  </div>
                </div>
              </div>
            </div>
            <div className="form-box">
              <div className="form-row">
                <label className="form-label">Your Name</label>
                <input className="form-input" type="text" placeholder="Full name" />
              </div>
              <div className="form-row">
                <label className="form-label">School / Institution Name</label>
                <input className="form-input" type="text" placeholder="School or organization name" />
              </div>
              <div className="form-row">
                <label className="form-label">Quantity Required</label>
                <input className="form-input" type="text" placeholder="e.g. 50 units, 100 chairs" />
              </div>
              <div className="form-row">
                <label className="form-label">Location</label>
                <input className="form-input" type="text" placeholder="City / State" />
              </div>
              <div className="form-row">
                <label className="form-label">Message (Optional)</label>
                <textarea className="form-textarea" placeholder="Product preferences, delivery timeline, or any other details..."></textarea>
              </div>
              <p className="form-note">* We typically respond within 24 hours on business days.</p>
              <button className="form-submit">Send Enquiry</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">NGFC</div>
        <p className="footer-tagline">New Golden Furnishers Co.</p>
        <div className="footer-divider"></div>
        <div className="footer-links">
          <a href="https://drive.google.com/drive/folders/1zPhY5I2gxiLjBLnqASZWEKp2u2dl0eca?usp=sharing" target="_blank" rel="noreferrer">Catalogue</a>
          <a href="https://share.google/nKTg7gVXtUH84OzNm" target="_blank" rel="noreferrer">Location</a>
          <a href="https://share.google/o35PptZG3X7ursBGA" target="_blank" rel="noreferrer">Fitting Videos</a>
          <a href="https://share.google/Uwz7XrcaYoBmzHOG2" target="_blank" rel="noreferrer">Feedback</a>
          <a href="https://www.instagram.com/ngfc.furnitures" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://tinyurl.com/2vjzs49y" target="_blank" rel="noreferrer">Amazon</a>
          <a href="https://tinyurl.com/bpwn8vwm" target="_blank" rel="noreferrer">Flipkart</a>
        </div>
        <p className="footer-copy">© 2025 New Golden Furnishers Co. All rights reserved.</p>
      </footer>
    </>
  );
}
