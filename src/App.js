import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import AboutPage from "./pages/AboutPage/AboutPage";
import Contact from "./pages/Contact/Contact";
import LocationPage from "./pages/Location/LocationPage";
import LocationDetails from "./pages/LocationDetails/LocationDetails";
import GymDetails from "./pages/GymDetails/GymDetails";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/about"
        element={<AboutPage />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      <Route
        path="/location"
        element={<LocationPage />}
      />

      <Route
        path="/location/:slug"
        element={<LocationDetails />}
      />

      <Route
        path="/gym/:id"
        element={<GymDetails />}
      />

    </Routes>
  );
}

export default App;