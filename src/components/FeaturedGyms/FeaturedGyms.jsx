import "./FeaturedGyms.css";

import gyms from "../../data/gym";

import GymCard from "../GymCard/GymCard";

function FeaturedGyms() {

    return (

        <section className="featured-section">

            <div className="featured-heading">

                <p>TOP GYMS</p>

                <h2>Featured Gyms</h2>

            </div>

            <div className="gym-grid">

                {gyms
                    .filter((gym) => gym.featured)
                    .map((gym) => (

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

        </section>

    );

}

export default FeaturedGyms;