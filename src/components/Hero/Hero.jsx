import "./Hero.css";
// import hero from "../../assets/images/hero.jpg";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

function Hero() {
    return (
        <section className="hero">

            {/* Left Side */}

            <div className="hero-left">

                <p className="hero-tag">
                    #1 Gym Finder
                </p>

                <h1>
                    FIND THE BEST
                    <br />
                    <span>GYMS NEAR YOU</span>
                </h1>

                <p className="hero-desc">
                    Discover top-rated gyms in Mayur Vihar Phase 3,
                    Noida and nearby locations. Compare facilities,
                    prices and choose the perfect fitness destination.
                </p>

                {/* Search Box */}

                <div className="search-box">

                    <FaMapMarkerAlt className="location-icon" />

                    <input
                        type="text"
                        placeholder="Search Location..."
                    />

                    <button>

                        <FaSearch />

                        Search

                    </button>

                </div>

                {/* Popular Locations */}

                <div className="popular">

                    <p>Popular Locations :</p>

                    <span>Mayur Vihar Phase 3</span>

                    <span>Noida Sector 62</span>

                    <span>Noida Sector 18</span>

                    <span>Indirapuram</span>

                </div>

            </div>


            {/* Right Side */}

            <div className="hero-right">

                {/* <img
          src={hero}
          alt="Hero"
        /> */}

                <img src="/hero.jpg" alt="Hero" />


                <div className="floating-card">

                    <h2>250+</h2>

                    <p>Verified Gyms</p>

                </div>

            </div>

        </section>
    );
}

export default Hero;