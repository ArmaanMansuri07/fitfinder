import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-heading">

        <h2>Why Choose FitFinder?</h2>

        <p>
          Find the best gyms around you with verified information,
          affordable memberships, and trusted ratings.
        </p>

      </div>

      <div className="about-container">

        <div className="about-card">

          <div className="about-icon">🏋️</div>

          <h3>Verified Gyms</h3>

          <p>
            We list trusted gyms with genuine details so you can
            choose confidently.
          </p>

        </div>

        <div className="about-card">

          <div className="about-icon">⭐</div>

          <h3>Top Rated</h3>

          <p>
            Discover highly rated gyms based on user reviews and
            overall quality.
          </p>

        </div>

        <div className="about-card">

          <div className="about-icon">💰</div>

          <h3>Affordable Plans</h3>

          <p>
            Compare membership prices and select the plan that fits
            your budget.
          </p>

        </div>

        <div className="about-card">

          <div className="about-icon">📍</div>

          <h3>Nearby Locations</h3>

          <p>
            Quickly explore gyms near your location with accurate
            addresses.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;