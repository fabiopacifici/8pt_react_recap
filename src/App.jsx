import AppHeader from "./components/AppHeader"
import AppMain from "./components/AppMain"
import { useState } from "react"
const app_name = 'Watch List'
const list = [
  'Starwars',
  'Avatar',
  'Inception',
  'Interstellar',
  'The Dark Knight'
]

function App() {
  const [movies, setMovies] = useState(list)

  return (
    <>

      <AppHeader logo={app_name} movies={movies} setMovies={setMovies} />
      <AppMain title={app_name} movies={movies} setMovies={setMovies} />

    </>
  )
}

export default App
