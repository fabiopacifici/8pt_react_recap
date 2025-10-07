import { useState } from "react"

export default function AppHeader({logo, movies, setMovies}) {
  const [query, setQuery] = useState('')


  function handleSubmit(e){
    e.preventDefault()
    console.log(query);
    console.log(movies);

    const filteredMovies = movies.filter((movie) => movie.toLowerCase().includes(query.toLowerCase()))
    console.log(filteredMovies);

    setMovies(filteredMovies)
    
    
  }

  return (
    <header>
      <div className="logo">
        {logo}
      </div>
      <form className="searchbox" onSubmit={handleSubmit}>
        <input type="search" placeholder="Search .." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="submit">Search</button>
      </form>
    </header>
  )
}