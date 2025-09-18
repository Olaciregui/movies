
import { useState} from 'react'
import './App.css'
import MovieList from './components/MovieList'
 import MovieForm from './components/movieForm'


function App() {

 
const [mostrar,setMostrar] = useState( false)
  const [movies, setMovies] = useState([
    { id:1, name : 'titanic', year: 1998},
     {id: 2,name : 'man of steel', year: 2012},
    {id:3, name : 'The Batman', year: 2022}
  ])

  const addMovies=(Newmovie)=>{
    setMovies([...movies, {...Newmovie,id: movies.length +1}])

  }
  return (
      
    <div>
     <MovieForm onAdd={addMovies}/>
      <button onClick={ ()=> setMostrar (!mostrar)}>{setMostrar? 'mostrar': 'ocultar'} </button>
     {mostrar&& <MovieList movie ={movies}/>}


  
  

    </div>
  )
}

export default App
