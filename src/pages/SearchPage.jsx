import { useEffect, useState } from "react"
import { PosterCard } from "../components/PosterCard"
import "../styles/SearchPage.css"

const key = "6635bf6324b6cf71e267174bc121f401"

export const SearchPage = () => {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)

  // 🔹 Traer populares por defecto
  useEffect(() => {
    const fetchPopular = async () => {
      setLoading(true)
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=es-ES&page=1`
      )
      const data = await res.json()
      setResults(data.results)
      setLoading(false)
    }
    fetchPopular()
  }, [])

  // 🔹 Buscar al escribir
  useEffect(() => {
    const fetchSearch = async () => {
      if (!query) return
      setLoading(true)
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${key}&language=es-ES&query=${query}`
      )
      const data = await res.json()
      setResults(data.results)
      setLoading(false)
    }

    const delay = setTimeout(fetchSearch, 500) // debounce
    return () => clearTimeout(delay)
  }, [query])

  return (
    <div className="search-page">
      <div className="search-container">
        <div className="search-left">
          <input
            type="text"
            placeholder="Buscar película..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="search-right">
          {loading ? (
            <div className="search-loader"></div>
          ) : results.length > 0 ? (
            <div className="search-results-grid">
              {results.map((movie) => (
                <PosterCard
                  key={movie.id}
                  id={movie.id}
                  url={movie.poster_path}
                  title={movie.title}
                />
              ))}
            </div>
          ) : (
            <p>No hay resultados</p>
          )}
        </div>
      </div>
    </div>
  )
}
