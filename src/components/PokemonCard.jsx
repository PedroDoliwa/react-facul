const PokemonCard = ({ pokemon, onCardClick }) => {
  const handleClick = () => {
    if (onCardClick) {
      onCardClick(pokemon)
    }
  }

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1)
  }

  return (
    <div 
      onClick={handleClick}
      className="card cursor-pointer group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      
      <div className="relative p-6">
        <div className="absolute top-2 right-2 text-gray-400 font-bold text-2xl opacity-50">
          #{pokemon.id}
        </div>
        
        <div className="flex justify-center mb-4">
          <div className="relative w-32 h-32 group-hover:scale-110 transition-transform duration-300">
            {(
              <img
                src={pokemon.sprites?.front_default || ''}
                alt={pokemon.name}
                className="w-32 h-32 object-contain"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const placeholder = e.currentTarget.nextElementSibling
                  if (placeholder) placeholder.style.display = 'flex'
                }}
              />
            )}
            <div className="hidden absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl border-4 border-indigo-300 items-center justify-center shadow-lg">
              <div className="text-center">
                <div className="text-4xl mb-1">⚡</div>
                <span className="block text-xs font-bold text-indigo-700">#{pokemon.id}</span>
                <span className="block text-xs text-indigo-500">{pokemon.name}</span>
              </div>
            </div>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
          {capitalizeFirstLetter(pokemon.name)}
        </h3>
        
        <div className="flex gap-2 justify-center flex-wrap">
          {pokemon.types?.map((type, index) => (
            <span 
              key={index}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-yellow-400 to-orange-400 text-white"
            >
              {capitalizeFirstLetter(type.type.name)}
            </span>
          ))}
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center justify-between bg-gray-50 p-2 rounded">
            <span className="text-gray-600 font-medium">HP</span>
            <span className="font-bold text-gray-800">{pokemon.stats?.[0]?.base_stat || 'N/A'}</span>
          </div>
          <div className="flex items-center justify-between bg-gray-50 p-2 rounded">
            <span className="text-gray-600 font-medium">Ataque</span>
            <span className="font-bold text-gray-800">{pokemon.stats?.[1]?.base_stat || 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PokemonCard

