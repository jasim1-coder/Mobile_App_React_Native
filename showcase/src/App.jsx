import React from 'react'
import './App.css'

function PhoneMockup({ title, children }) {
  return (
    <div className="phone-wrapper">
      <div className="phone-mockup">
        <div className="notch"></div>
        <div className="screen-container">
          {children}
        </div>
        <div className="screen-label">{title}</div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="showcase-container">
      <header>
        <h1 className="logo-showcase">FirstStop</h1>
        <p className="tagline-showcase">Qatar's Trusted Mobile Store — UI/UX Showcase</p>
      </header>

      <main className="mockup-grid">
        {/* Welcome Screen */}
        <PhoneMockup title="Welcome">
          <div className="screen-welcome">
            <div className="mock-title">FirstStop</div>
            <p className="mock-subtitle">Qatar's Trusted Mobile Store</p>
            <div className="mock-btn">Get Started</div>
          </div>
        </PhoneMockup>

        {/* Home Screen */}
        <PhoneMockup title="Home">
          <div className="screen-home">
            <div className="mock-header">
              <div style={{fontSize: '0.8rem', color: '#6B7280'}}>Marhaba,</div>
              <div style={{fontWeight: 800, color: '#8A1538'}}>FirstStop Mobile</div>
              <div className="mock-search">Search iPhone, Samsung...</div>
            </div>
            <div className="mock-banner">
              <div className="mock-banner-title">iPhone 15 Pro<br/>Offer</div>
              <p style={{fontSize: '0.7rem', marginTop: 5}}>500 QAR OFF</p>
            </div>
            <div className="mock-cats">
              <div className="mock-cat"></div>
              <div className="mock-cat"></div>
              <div className="mock-cat"></div>
              <div className="mock-cat"></div>
            </div>
          </div>
        </PhoneMockup>

        {/* Product Listing */}
        <PhoneMockup title="Listing">
          <div className="screen-product">
            <div className="mock-tabs">
              <div className="mock-tab active">All</div>
              <div className="mock-tab">iPhone</div>
              <div className="mock-tab">Samsung</div>
            </div>
            <div className="mock-grid-inner">
              <div className="mock-card">
                <div className="mock-card-img"></div>
                <div className="mock-card-price">4,299 QAR</div>
              </div>
              <div className="mock-card">
                <div className="mock-card-img"></div>
                <div className="mock-card-price">3,199 QAR</div>
              </div>
              <div className="mock-card">
                <div className="mock-card-img"></div>
                <div className="mock-card-price">1,299 QAR</div>
              </div>
              <div className="mock-card">
                <div className="mock-card-img"></div>
                <div className="mock-card-price">2,499 QAR</div>
              </div>
            </div>
          </div>
        </PhoneMockup>

        {/* Cart Screen */}
        <PhoneMockup title="Cart">
          <div className="screen-product" style={{display: 'flex', flexDirection: 'column'}}>
            <div style={{padding: 20, fontWeight: 800, borderBottom: '1px solid #EEE'}}>My Cart (2)</div>
            <div style={{flex: 1, padding: 20}}>
              <div style={{display: 'flex', gap: 15, marginBottom: 20}}>
                <div style={{width: 60, height: 60, background: '#F3F4F6', borderRadius: 10}}></div>
                <div>
                  <div style={{fontWeight: 700, fontSize: '0.9rem'}}>iPhone 15 Pro</div>
                  <div style={{color: '#8A1538', fontWeight: 800}}>4,299 QAR</div>
                </div>
              </div>
            </div>
            <div style={{padding: 20, background: '#F9FAFB', borderTop: '1px solid #EEE'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 10}}>
                <span>Total</span>
                <span style={{fontWeight: 800, color: '#8A1538'}}>4,299 QAR</span>
              </div>
              <div className="mock-btn" style={{marginTop: 10, textAlign: 'center'}}>Checkout</div>
            </div>
          </div>
        </PhoneMockup>
      </main>
    </div>
  )
}

export default App
