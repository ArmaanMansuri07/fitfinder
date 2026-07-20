import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Location from "../Location/Location";
import About from "../../components/About/About";
import FeaturedGyms from "../../components/FeaturedGyms/FeaturedGyms";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Location />
      <About />
      <FeaturedGyms />
      <Footer />
    </>
  );
}

export default Home;