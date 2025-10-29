import React  from "react"
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/about";
import Testimonials from "./pages/Testimonials";
import Pricing from "./pages/Pricing";
import CarItineraries from "./pages/CarItineraries";
import FAQ from "./pages/FAQ";
import Gallery from "./pages/Gallery";

function App() {
  return (
    <div className="min-h-screen w-full">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/car-itineraries" element={<CarItineraries />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </div>
  );
}

export default App;
