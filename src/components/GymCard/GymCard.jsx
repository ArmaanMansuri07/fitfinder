import "./GymCard.css";
import { Link } from "react-router-dom";

function GymCard(props) {
  return (
    <div className="gym-card">

      <img
        src={props.image}
        alt={props.name}
        className="gym-image"
      />

      <div className="gym-content">

        <div className="rating">
          ⭐ {props.rating}
        </div>

        <h3>{props.name}</h3>

        <p className="address">
          📍 {props.address}
        </p>

        <h4>
          ₹{props.price}
          <span>/month</span>
        </h4>

        <div className="tags">

          <span>{props.tag1}</span>

          <span>{props.tag2}</span>

          <span>{props.tag3}</span>

        </div>

        <div className="card-footer">

          <Link
            to={`/gym/${props.id}`}
            className="details-btn"
          >
            View Details →
          </Link>

        </div>

      </div>

    </div>
  );
}

export default GymCard;