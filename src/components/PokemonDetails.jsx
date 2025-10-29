const PokemonDetails = ({ pokemon, onClose }) => {
  if (!pokemon) return null

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1)
  }

  const getTypeColor = (type) => {
    const colors = {
      grass: 'from-green-400 to-emerald-500',
      fire: 'from-red-400 to-orange-500',
      water: 'from-blue-400 to-cyan-500',
      electric: 'from-yellow-400 to-amber-500',
      psychic: 'from-pink-400 to-rose-500',
      ice: 'from-cyan-400 to-sky-500',
      dragon: 'from-indigo-400 to-purple-500',
      dark: 'from-gray-500 to-slate-600',
      fairy: 'from-pink-400 to-fuchsia-500',
      normal: 'from-gray-400 to-slate-500',
      bug: 'from-lime-400 to-green-500',
      fighting: 'from-red-500 to-orange-600',
      flying: 'from-sky-400 to-indigo-500',
      ghost: 'from-purple-400 to-indigo-500',
      ground: 'from-amber-600 to-orange-700',
      poison: 'from-purple-500 to-fuchsia-600',
      rock: 'from-yellow-600 to-amber-700',
      steel: 'from-slate-400 to-gray-500'
    }
    return colors[type] || 'from-gray-400 to-gray-600'
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className={`bg-gradient-to-r ${getTypeColor(pokemon.types[0]?.type.name)} p-8 rounded-t-2xl`}>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">
                {capitalizeFirstLetter(pokemon.name)}
              </h2>
              <p className="text-white opacity-90">#{pokemon.id}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl font-bold transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-8">
          <div className="flex justify-center mb-6">
            <img
              src={pokemon.sprites?.front_default || ''}
              alt={pokemon.name}
              className="w-64 h-64 object-contain"
              loading="lazy"
            />
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold mb-2 text-gray-700">Tipos</h3>
            <div className="flex gap-2">
              {pokemon.types.map((type, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-indigo-400 to-purple-500 text-white"
                >
                  {capitalizeFirstLetter(type.type.name)}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold mb-3 text-gray-700">Estatísticas Base</h3>
            <div className="space-y-2">
              {pokemon.stats.map((stat, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-semibold text-gray-700 capitalize">
                      {stat.stat.name.replace('-', ' ')}
                    </span>
                    <span className="text-sm font-bold text-gray-800">{stat.base_stat}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Altura</p>
              <p className="text-lg font-bold text-gray-800">{(pokemon.height / 10).toFixed(1)} m</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Peso</p>
              <p className="text-lg font-bold text-gray-800">{(pokemon.weight / 10).toFixed(1)} kg</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-bold mb-2 text-gray-700">Habilidades</h3>
            <div className="flex flex-wrap gap-2">
              {pokemon.abilities.map((ability, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold"
                >
                  {capitalizeFirstLetter(ability.ability.name)}
                  {ability.is_hidden && ' (Oculta)'}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PokemonDetails

