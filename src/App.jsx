import React from 'react'

import saludo from './saludo'
import matematicasmagicas from './matematicasmagicas'
import TarjetaUsuario from './TarjetaUsuario'
import BotonLike from './BotonLike'
import PostConEfecto from './PostConEfecto'

const App = () => {
  return (
    <div>
      {saludo()}
      {matematicasmagicas()}
     
      
     
      

      <h1>Lista de jugadores</h1>

      <TarjetaUsuario nombre="Lucia" juegoFavorito="valorant" />
      <TarjetaUsuario nombre="Marcos" juegoFavorito="minecraft" />
      <TarjetaUsuario nombre="Sofia" juegoFavorito="fortnite" />
      <BotonLike />
      <PostConEfecto />
    
    </div>
  )
}

export default App