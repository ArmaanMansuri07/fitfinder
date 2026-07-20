import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Column 1 */}

        <div className="footer-col">

          <h2 className="footer-logo">
            <span>Fit</span>Finder
          </h2>

          <p>
            Find the best gyms near you with verified information,
            affordable memberships and trusted ratings.
          </p>

        </div>

        {/* Column 2 */}

        <div className="footer-col">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/about">About</Link>

          <Link to="/location">Locations</Link>

          <Link to="/contact">Contact</Link>

        </div>

        {/* Column 3 */}

        <div className="footer-col">

          <h3>Popular Locations</h3>

          <p>Mayur Vihar Ph-3</p>

          <p>Noida Sec-18</p>

          <p>Indirapuram</p>

          <p>Noida Sec-62</p>

        </div>

        {/* Column 4 */}

        <div className="footer-col">

          <h3>Contact</h3>

          <p>📍 Delhi, India</p>

          <p>📞 +91 88021 14116</p>

          <p>✉ armaanmansuri0707@gmail.com</p>

        </div>

      </div>

      <div className="footer-bottom">

        <p>

          © 2026 FitFinder. All Rights Reserved.

        </p>

      </div>

    </footer>
  );
}

export default Footer;