import { useParams } from "react-router-dom";

import gyms from "../../data/gym";

import GymCard from "../../components/GymCard/GymCard";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import "./LocationDetails.css";

function LocationDetails() {

  const { slug } = useParams();

  const filteredGyms = gyms.filter(
    (gym) => gym.location === slug
  );

  return (
    <>
      <Navbar />

      <div className="location-page">

        <h1 className="location-title">
          {slug.replaceAll("-", " ")}
        </h1>

        <div className="gym-grid">

          {filteredGyms.map((gym) => (

            <GymCard
              key={gym.id}
              id={gym.id}
              image={gym.image}
              name={gym.name}
              rating={gym.rating}
              address={gym.address}
              price={gym.price}
              tag1={gym.tag1}
              tag2={gym.tag2}
              tag3={gym.tag3}
            />

          ))}

        </div>

      </div>

      <Footer />
    </>
  );

}

export default LocationDetails;