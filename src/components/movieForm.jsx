import { useState } from 'react'

export default function MovieForm({onAdd}) {
  
  const [name, setName] = useState('')
  const [year, setYear] = useState('')

  const handleSubmit = (event)=>{
    event.preventDefault()
    if(!name || !year)return
    onAdd( { name: name, year:year})
    setName('')
    setYear('')
 
  }

  return (

    <form className='formulario' onSubmit ={handleSubmit}>
        <input type="text" placeholder='insertar pelicula' onChange={(e)=>setName(e.target.value)} />
        <input type="text" placeholder='insertar año' onChange={(e)=>setYear(e.target.value)} />
        <button type= "submit">enviar</button>
    </form>

  );
}
