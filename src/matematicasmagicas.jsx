import React from 'react'

function matematicasmagicas() {
    const nombre = "Alex";
    const edad = 17;
    const anioNacimiento = 2024 - edad;
    return (
        <div className="tarjeta">
       <h2>perfil del {nombre}</h2>
       <p>si tiene {edad} años , naciste aproximadamente en {anioNacimiento}.</p>
       <p>¿cuanto es 5 por 5 ? ! es {5*5}</p>
        </div>
    );
}


export default matematicasmagicas