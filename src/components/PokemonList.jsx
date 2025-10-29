import PokemonCard from './PokemonCard'

const PokemonList = ({ pokemons, onPokemonClick }) => {
  if (!pokemons || pokemons.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg font-semibold">
          Nenhum Pokémon encontrado
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
      {pokemons.map((pokemon) => (
        <PokemonCard 
          key={pokemon.id} 
          pokemon={pokemon} 
          onCardClick={onPokemonClick}
        />
      ))}
    </div>
  )
}

export default PokemonList

