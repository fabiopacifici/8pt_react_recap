

export default function WatchList({list, setMovies}){

  function handleClick(index){
    console.log('Clicked element', index);
    
    console.log(list);
    
    // filter the list 
    const filteredMovies = list.filter((_, i) => i !== index )

    console.log(filteredMovies);
    
    // invoke the setMovies to update the list 
    setMovies(filteredMovies)
  }


  return (
    <ul>
      {list.map((item, i) =>

        <li key={i}>
          {item}

          <button onClick={()=> handleClick(i)}>
            Delete
          </button>
        </li>
      )}
    </ul>
  )
}