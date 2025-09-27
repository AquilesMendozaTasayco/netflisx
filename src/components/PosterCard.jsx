import { Link } from 'react-router-dom'
import '../styles/PosterCard.css'

const IMG = "https://image.tmdb.org/t/p/w500/"

export const PosterCard = ({id, url, title}) => {
  return (
    <article className="nf-poster">
        <Link to={"/details/" + id}>
          <img src={IMG + url} alt={title} />
        </Link>
    </article>
  )
}
