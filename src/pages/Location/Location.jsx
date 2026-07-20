import "./Location.css";
import locations from "../../data/location";
import { Link } from "react-router-dom";

function Location() {
  return (
    <section className="location-section">

      <div className="section-heading">
        <p>EXPLORE</p>
        <h2>Popular Locations</h2>
      </div>

      <div className="location-container">

        {locations.map((location) => (
          <div className="location-card" key={location.id}>

            <img
              src={location.image}
              alt={location.name}
            />

            <div className="location-content">

              <h3>{location.name}</h3>

              <p>{location.gyms}+ Gyms</p>

              <Link
                to={`/location/${location.slug}`}
                className="explore-btn"
              >
                Explore →
              </Link>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Location;