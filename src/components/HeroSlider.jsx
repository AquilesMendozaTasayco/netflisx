import React, { useState, useEffect } from "react";
import '../styles/HeroSlider.css';
import { Link } from "react-router-dom";

export const HeroSlider = ({ movies }) => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? movies.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === movies.length - 1 ? 0 : current + 1);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev === movies.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  if (!movies || movies.length === 0) return null;

  const IMG = "https://image.tmdb.org/t/p/original";

  return (
    <div className="hero-slider">
      {movies.map((movie, index) => (
        <Link to={`/details/${movie.id}`}>
          <img
            key={movie.id}
            src={IMG + movie.backdrop_path}
            alt={movie.title}
            className={index === current ? "hero-image active" : "hero-image"}
          />
        </Link>

      ))}

      <button className="hero-btn left" onClick={prevSlide}>&#10094;</button>
      <button className="hero-btn right" onClick={nextSlide}>&#10095;</button>
    </div>
  );
};
