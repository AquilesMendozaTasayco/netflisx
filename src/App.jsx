import { Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { DetailsMovie } from './pages/DetailsMovie'
import { useEffect, useState } from 'react'
import { MyList } from './pages/MyList'
import { SearchPage } from './pages/SearchPage'
import { MySeries } from './pages/MySeries'
import { MoviesPage } from './pages/MoviesPage'
import './App.css'

function App() {  
  const [myList, setMyList] = useState(() => {
      const saved = localStorage.getItem("myList")
      return saved ? JSON.parse(saved) : []
  })
    useEffect(() => {
     localStorage.setItem("myList", JSON.stringify(myList))
    }, [myList])

  return (
    <Routes>
      <Route path='/' element={<Home myList={myList} />}/>
      <Route path='/details/:id' element={<DetailsMovie myList={myList} setMyList={setMyList}/>}/>
      <Route path='/myList' element={<MyList myList={myList} setMyList={setMyList}/>}/>
      <Route path='/search' element={<SearchPage />} />
      <Route path='/series' element={<MySeries />} />
      <Route path='/movies' element={<MoviesPage />} />
    </Routes>
  )
}

export default App
