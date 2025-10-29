import { useState, useEffect } from 'react'
import { getPokemonDetails } from '../services/api'
import { useFetch } from '../hooks/useFetch'
import SearchForm from '../components/SearchForm'
import PokemonList from '../components/PokemonList'
import PokemonDetails from '../components/PokemonDetails'

const Home = () => {
  const [pokemons, setPokemons] = useState([])
  const [filteredPokemons, setFilteredPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPokemon, setSelectedPokemon] = useState(null)
  const [showDetails, setShowDetails] = useState(false)

  const { data: allList, loading: loadingList, error: listError } = useFetch('https://pokeapi.co/api/v2/pokemon?limit=1000')

  useEffect(() => {
    if (!allList || !allList.results) return
    loadInitialPokemons(allList)
    
  }, [allList])

  useEffect(() => {
    filterPokemons()
  }, [searchTerm, pokemons])

  const loadInitialPokemons = async (listData) => {
    try {
      setLoading(true)
      
      const source = listData || allList
      const initialPromises = source.results.slice(0, 10).map(async (pokemon) => {
        const pokemonId = pokemon.url.split('/').slice(-2, -1)[0]
        return await getPokemonDetails(pokemonId)
      })
      
      const initialPokemons = await Promise.all(initialPromises)
      setPokemons(initialPokemons)
      setFilteredPokemons(initialPokemons)
    } catch (error) {
      console.error('Erro ao carregar pokémons:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterPokemons = () => {
    if (!searchTerm.trim()) {
      setFilteredPokemons(pokemons)
      return
    }

    const filtered = pokemons.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredPokemons(filtered)
  }

  const handleSearch = async (search) => {
    setSearchTerm(search)
    
    if (!search.trim()) {
      return
    }

    try {
      setLoading(true)
      const results = allList?.results || []
      const matchingPokemons = results.filter(pokemon =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
      ).slice(0, 20) // Limita a 20 resultados
      
      const pokemonDetails = await Promise.all(
        matchingPokemons.map(async (pokemon) => {
          const pokemonId = pokemon.url.split('/').slice(-2, -1)[0]
          return await getPokemonDetails(pokemonId)
        })
      )
      
      setFilteredPokemons(pokemonDetails)
    } catch (error) {
      console.error('Erro ao buscar pokémons:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePokemonClick = (pokemon) => {
    setSelectedPokemon(pokemon)
    setShowDetails(true)
  }

  const handleCloseDetails = () => {
    setShowDetails(false)
    setSelectedPokemon(null)
  }

  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-8 shadow-xl">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-2 drop-shadow-lg">
            Catálogo de Pokémons
          </h1>
          <p className="text-xl text-blue-100">
            Explore o mundo dos Pokémons
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <SearchForm onSearch={handleSearch} />

        <div className="text-center mb-6">
          <p className="text-gray-600 font-semibold">
            {filteredPokemons.length > 0 
              ? `${filteredPokemons.length} Pokémon(s) encontrado(s)` 
              : 'Nenhum Pokémon encontrado'}
          </p>
        </div>

        {!loading && (
          <PokemonList 
            pokemons={filteredPokemons} 
            onPokemonClick={handlePokemonClick}
          />
        )}

        {showDetails && selectedPokemon && (
          <PokemonDetails 
            pokemon={selectedPokemon} 
            onClose={handleCloseDetails}
          />
        )}
      </main>

      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-300">
            Dados fornecidos por{' '}
            <a 
              href="https://pokeapi.co/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 underline font-semibold"
            >
              PokéAPI
            </a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Home

