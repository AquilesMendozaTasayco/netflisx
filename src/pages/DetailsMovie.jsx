import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import '../styles/DetailsMovie.css'

const key = '6635bf6324b6cf71e267174bc121f401'

export const DetailsMovie = ({myList, setMyList}) => {
    const [videos, setVideos] = useState([])
    const [movie, setMovie] = useState(null)

    const { id } = useParams()

    useEffect(() => {
        const fetchTrailer = async () => {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${key}&language=es-ES`)
        const data = await res.json()
        setVideos(data.results)
    }
        fetchTrailer()
    },[id])

    const trailer = videos.find(v => v.type === "Trailer" && v.site === "YouTube")  
    
    const fetchDetails = async () => {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${key}&language=es-ES`)
        const data = await res.json()
        setMovie(data)
    }

    useEffect(() => {
        fetchDetails()
    })

    if(!movie) return <p style={{color:"#fff"}}>Cargando...</p>

    const addToList = () => {
        if(!myList.find(m => m.id === movie.id)){
            setMyList([...myList, movie])   
        }
    }

    const removeFromList = () => {
        setMyList(myList.filter(m => m.id !== movie.id))
    }

    const isInList = myList.some(m => m.id === movie.id)

  return (
    <div className="video-container">
        {trailer ? (
            <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?controls=0&autoplay=1&mute=1&rel=0&modestbranding=1&disablekb=1`}
                title="Trailer"
                frameBorder="0"
                allowFullScreen
            ></iframe>
        ): <p style={{color:"#fff", textAlign:"center"}}>No hay trailer disponible</p>}

        <div className="movie-overlay">
            <h1 className="movie-title">{movie.title}</h1>
        <p className="dt-movie">
            <span className="year">{movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A"} </span>
            <span className="gender">{movie.genres && movie.genres.length > 0 ? movie.genres[0].name : "Sin género"}</span> 
            <span className="time">{movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : "Sin duración"}</span> 
            <span className="rate">{movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</span> 
        </p>
        <p className="description">{movie.overview }</p>
        <div className="buttons">
            <button><i className="bi bi-play-fill"></i>Ver</button>
            {!isInList ? (
                <button onClick={addToList}>
                    <i className="bi bi-plus-lg"></i>
                    Agregar a Mi lista
                </button>
            ): (
                <button onClick={removeFromList}> 
                    <i className="bi bi-plus-lg"></i>
                    Quitar de Mi Lista
                </button>
            )}
            <button><i className="bi bi-distribute-vertical"></i>Mas titulos similares</button>
        </div>
        </div>  
    </div>
  )
}
