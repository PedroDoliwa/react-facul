import axios from 'axios'

const BASE_URL = 'https://pokeapi.co/api/v2'
export const getPokemonList = async (limit = 20, offset = 0) => {
  try {
    const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`)
    return response.data
  } catch (error) {
    throw new Error('Erro ao buscar lista de pokémons')
  }
}

export const getPokemonDetails = async (pokemonId) => {
  try {
    const response = await axios.get(`${BASE_URL}/pokemon/${pokemonId}`)
    return response.data
  } catch (error) {
    throw new Error('Erro ao buscar dados do pokémon')
  }
}

export const getAllPokemons = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/pokemon?limit=1000`)
    return response.data
  } catch (error) {
    throw new Error('Erro ao buscar lista de pokémons')
  }
}

