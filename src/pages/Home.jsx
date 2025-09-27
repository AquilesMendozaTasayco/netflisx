import { Navbar } from '../components/Navbar'
import { MovieRow } from '../components/MovieRow'
import { HeroSlider } from '../components/HeroSlider'
import { useEffect, useState } from 'react'

const key = '6635bf6324b6cf71e267174bc121f401'

export const Home = ({myList}) => {
const [popular, setPopular] = useState([])
  const [accion, setAccion] = useState([])
  const [comedia, setComedia] = useState([])
  const [terrror, setTerror] = useState([])
  const [animacion, setAnimacion] = useState([])

  const fetchPopular = async () => {
    const res = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=es-ES&page=1`)
    const data = await res.json()
    setPopular(data.results)
  }

  const fetchMoviesByGenre = async (id) => {
    const res = await fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${key}&with_genres=${id}`)
    const data = await res.json()
    return data.results
  }

  useEffect(() => {
    fetchMoviesByGenre(28).then(setAccion)
    fetchMoviesByGenre(35).then(setComedia)
    fetchMoviesByGenre(27).then(setTerror)
    fetchMoviesByGenre(16).then(setAnimacion)
  },[])

  useEffect(() => {
    fetchPopular()
  },[])

  return (
    <>
      <Navbar />
      <HeroSlider title={"Peliculas Populares"} movies={popular}/>
      <MovieRow title={"Accion"} movies={accion}/>
      <MovieRow title={"Terrror"} movies={terrror}/>
    {myList.length > 0
      ? <MovieRow title={"Mi Lista"} movies={myList}/>
      : <MovieRow title={"Animación"} movies={animacion}/>
    }
      <MovieRow title={"Comedia"} movies={comedia}/>
    </>
  )
}
