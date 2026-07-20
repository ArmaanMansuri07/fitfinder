import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./AboutPage.css";

function AboutPage() {
  return (
    <>
      <Navbar />

      <section className="about-page">

        <div className="about-banner">

          <h1>About FitFinder</h1>

          <p>
            FitFinder is a modern platform designed to help people
            discover the best gyms nearby with trusted information,
            verified ratings, and affordable membership plans.
          </p>

        </div>

        <div className="about-grid">

          <div className="about-box">

            <h2>🏋️ Our Mission</h2>

            <p>
              Our mission is to simplify the process of finding the
              perfect gym by providing reliable information,
              transparent pricing, and an excellent user experience.
            </p>

          </div>

          <div className="about-box">

            <h2>🎯 Our Vision</h2>

            <p>
              We aim to become India's most trusted fitness discovery
              platform where users can compare gyms with confidence.
            </p>

          </div>

          <div className="about-box">

            <h2>⭐ Why Choose Us?</h2>

            <ul>

              <li>Verified Gym Listings</li>

              <li>Affordable Membership Plans</li>

              <li>Real Ratings & Reviews</li>

              <li>Easy Location Search</li>

              <li>Premium User Experience</li>

            </ul>

          </div>

        </div>

        <div className="stats">

          <div className="stat-card">

            <h2>100+</h2>

            <p>Verified Gyms</p>

          </div>

          <div className="stat-card">

            <h2>20+</h2>

            <p>Locations</p>

          </div>

          <div className="stat-card">

            <h2>5000+</h2>

            <p>Happy Members</p>

          </div>

          <div className="stat-card">

            <h2>4.8★</h2>

            <p>Average Rating</p>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default AboutPage;