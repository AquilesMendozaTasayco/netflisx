import { useEffect, useState } from "react"
import { Navbar } from "../components/Navbar"
import { PosterCard } from "../components/PosterCard"
import '../styles/MyList.css'

const key = "6635bf6324b6cf71e267174bc121f401"

export const MoviesPage = () => {
  const [movies, setMovies] = useState([])

  useEffect(() => {
    const fetchMovies = async () => {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=es-ES`
      )
      const data = await res.json()
      setMovies(data.results)
    }
    fetchMovies()
  }, [])

  return (
    <>
      <Navbar />
      <div className="my-list">
        <h4>Todas las Películas</h4>

        <div className="list">
          {movies.map((movie) => (
            <PosterCard
              key={movie.id}
              id={movie.id}
              url={movie.poster_path}
              title={movie.title}
            />
          ))}
        </div>
      </div>
    </>
  )
}
