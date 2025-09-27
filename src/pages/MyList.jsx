import { Navbar } from "../components/Navbar"
import { PosterCard } from "../components/PosterCard"
import '../styles/MyList.css'

export const MyList = ({ myList, setMyList }) => {
  return (
    <>
      <Navbar />    
      <div className="my-list">
        <h4>Mi Lista</h4>

        {myList.length === 0 ? (
          <p style={{ color: "#aaa", textAlign: "center", marginTop: "50px", fontSize: "18px" }}>
            No tienes ninguna película en tu lista.
          </p>
        ) : (
          <div className="list">
            {myList.map(movie => (
              <PosterCard 
                key={movie.id}
                id={movie.id}
                url={movie.poster_path}
                title={movie.title}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
