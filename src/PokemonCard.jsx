import React from 'react'

function PokemonCard({pokemonData}) {
  return (
    <li  className=" rounded-lg w-[20rem]  p-4 m-4 bg-gradient-to-b from-green-200 to-indigo-500 h-[370px]  flex flex-col items-center gap-4">
    <h2 className='font-bold text-2xl shadow-2xl p-2 rounded-xl bg-blue-400  text-white'>{pokemonData.name}</h2>
    <img src={pokemonData.sprites.other.dream_world.front_default} alt={pokemonData.name} className='w-fill h-[208px] transition-transform duration-500 hover:scale-120'  />
    <div className='flex space-x-2  p-2 bg-green-600 text-white rounded-xl  '>
        <p><span className='font-bold' >Height </span>{pokemonData.height}</p>
        <p><span className='font-bold'  >Weight </span>{pokemonData.weight}</p>
        <p><span className='font-bold' >Speed </span>{pokemonData.stats[5].base_stat}</p>
    </div>
    </li>
  )
}

export default PokemonCard