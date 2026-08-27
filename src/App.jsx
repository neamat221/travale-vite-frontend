import { useState, createContext, useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import DestinationDetail from "./pages/DestinationDetail";
import Experience from "./pages/Experience";
import About from "./pages/About";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

export const LikedContext = createContext();

export function useLiked() {
  return useContext(LikedContext);
}

export default function App() {
  const [liked, setLiked] = useState([]);

  const toggleLike = (name) =>
    setLiked((v) => v.includes(name) ? v.filter(x => x !== name) : [...v, name]);

  return (
    <LikedContext.Provider value={{ liked, toggleLike }}>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:slug" element={<DestinationDetail />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/about" element={<About />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </LikedContext.Provider>
  );
}
