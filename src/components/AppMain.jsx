import { useState } from "react"
import WatchList from "./WatchList"
const list = [
  'Starwars',
  'Avatar',
  'Inception',
  'Interstellar',
  'The Dark Knight'
]

export default function AppMain({ title }) {
  const [movies, setMovies] = useState(list)
  const [newMovie, setNewMovie] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    console.log(newMovie);
    setMovies([newMovie, ...movies])
    
    setNewMovie('')
  }

/*   function handleChange(e) {
    setNewMovie(e.target.value)
  } */


  function handleClick(index) {
    console.log('Clicked element', index);

    console.log(movies);

    // filter the list 
    const filteredMovies = movies.filter((_, i) => i !== index)

    console.log(filteredMovies);

    // invoke the setMovies to update the list 
    setMovies(filteredMovies)
  }



  return (
    <main>
      <div className="flex">
        <h1>{title}</h1>
     
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Add Movie" value={newMovie} onChange={(e)=> setNewMovie(e.target.value)}  />
        </form>
      </div>

      <WatchList list={movies} onTrashClick={handleClick} />
    </main>
  )
}