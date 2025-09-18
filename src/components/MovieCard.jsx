import React from 'react'


export default function MovieCard({name, year}) {

  return (
   <div className='moviecard'>
       <h2>{name}</h2>
       <h3>{year}</h3>
   </div>

    
  )
}
