import { Link, useParams } from "react-router-dom";
import gyms from "../../data/gym";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./GymDetails.css";

function GymDetails() {
  const { id } = useParams();

  const gym = gyms.find((item) => item.id === Number(id));

  if (!gym) {
    return <h1>Gym Not Found</h1>;
  }

  return (
    <>
      <Navbar />

      {/* HERO */}

      <section className="gym-hero">

        <img
          src={gym.image}
          alt={gym.name}
          className="hero-image"
        />

        <div className="hero-overlay">

          <Link to="/" className="back-btn">
            ← Back
          </Link>

          <span className="rating-badge">
            ⭐ {gym.rating}
          </span>

          <h1>{gym.name}</h1>

          <p>📍 {gym.address}</p>

          <h2>
            ₹{gym.price}
            <span> / Month</span>
          </h2>

          <div className="hero-buttons">

            <button className="join-btn">
              Join Now
            </button>

            <a
              href={gym.direction}
              target="_blank"
              rel="noreferrer"
              className="direction-btn"
            >
              Get Directions
            </a>

          </div>

        </div>

      </section>

      {/* ABOUT + SIDEBAR */}

      <section className="gym-info">

        <div className="left-side">

          <div className="info-card">

            <h2>About Gym</h2>

            <p>{gym.description}</p>

          </div>

          <div className="info-card">

            <h2>Facilities</h2>

            <div className="facility-grid">

              {gym.facilities.map((item, index) => (

                <div
                  key={index}
                  className="facility-item"
                >
                  ✔ {item}
                </div>

              ))}

            </div>

          </div>

        </div>

        <div className="right-side">

          <div className="membership-card">

            <h3>Membership</h3>

            <h1>₹{gym.price}</h1>

            <p>Starting From / Month</p>

            <button>
              Join Membership
            </button>

          </div>

          <div className="contact-card">

            <h3>Contact</h3>

            <p>📞 {gym.phone}</p>

            <p>🕒 {gym.timing}</p>

            <p>📍 {gym.address}</p>

          </div>

        </div>

      </section>

      {/* MEMBERSHIP PLANS */}

      <section className="membership-section">

        <h2>Membership Plans</h2>

        <div className="plans-grid">

          {gym.plans.map((plan, index) => (

            <div
              className="plan-card"
              key={index}
            >

              <span>{plan.tag}</span>

              <h3>{plan.duration}</h3>

              <h1>{plan.price}</h1>

              <button>
                Join Now
              </button>

            </div>

          ))}

        </div>

      </section>
            {/* GALLERY */}

      <section className="gallery-section">

  <h2>Gym Gallery</h2>

  <div className="gallery-grid">

    <div className="gallery-left">

      <img
        src={gym.gallery[0]}
        alt={gym.name}
      />

    </div>

    <div className="gallery-right">

      <img
        src={gym.gallery[1]}
        alt={gym.name}
      />

      <img
        src={gym.gallery[2]}
        alt={gym.name}
      />

    </div>

  </div>

</section>

      {/* GOOGLE MAP */}

      <section className="map-section">

        <h2>Gym Location</h2>

        <iframe
          src={gym.map}
          title="Gym Location"
          loading="lazy"
          allowFullScreen
        ></iframe>

      </section>

      <Footer />

    </>
  );
}

export default GymDetails;