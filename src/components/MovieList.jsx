
import MovieCard from './MovieCard' 



export default function MovieList({movie}) {
  
  return (
    <div>
     {movie.map((movie)=>(
     < MovieCard key={movie.id} name ={movie.name} year={movie.year}/>
     ))}
      
    </div>
  )
}
