import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>MediGuide</h3>
          <p>Your trusted source for medicine and drug information</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/medicines">Browse Medicines</a></li>
            <li><a href="/about">About Us</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Information</h4>
          <ul>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Data Source</h4>
          <p>Medicine data provided by RxNorm API - National Library of Medicine</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 MediGuide. All rights reserved.</p>
      </div>
    </footer>
  )
}
