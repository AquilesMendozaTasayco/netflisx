import { PosterCard } from "./PosterCard";
import '../styles/MovieRow.css';
import { useRef } from "react";

export const MovieRow = ({ title, movies }) => {
  const sliderRef = useRef(null);
  const scrollAmount = 300;

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <div className="movie-row">
      <h2>{title}</h2>
      <div className="slider-container">
        <button className="left-btn" onClick={scrollLeft}>&#10094;</button>
        <div className='slider' ref={sliderRef}>
          {movies.map(movie => (
            <PosterCard 
              key={movie.id}
              id={movie.id}
              url={movie.poster_path}
              title={movie.title}
            />
          ))}
        </div>
        <button className="right-btn" onClick={scrollRight}>&#10095;</button>
      </div>
    </div>
  );
}
