import { useEffect, useState } from "react"
import { Navbar } from "../components/Navbar"
import { PosterCard } from "../components/PosterCard"
import '../styles/MyList.css'

const key = "6635bf6324b6cf71e267174bc121f401"

export const MySeries = () => {
  const [series, setSeries] = useState([])

  const fetchSeries = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/tv/popular?api_key=${key}&language=es-ES&page=1`
      )
      const data = await res.json()
      setSeries(data.results)
    } catch (error) {
      console.error("Error al cargar series:", error)
    }
  }

  useEffect(() => {
    fetchSeries()
  }, [])

  return (
    <>
      <Navbar />
      <div className="my-list">
        <h4>Series Populares</h4>

        <div className="list">
          {series.map(serie => (
            <PosterCard
              key={serie.id}
              id={serie.id}
              url={serie.poster_path}
              title={serie.name}   
            />
          ))}
        </div>
      </div>
    </>
  )
}
