import { useState } from 'react'

const SearchForm = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(searchTerm)
  }

  const handleClear = () => {
    setSearchTerm('')
    onSearch('')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-4 max-w-2xl mx-auto">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar Pokémon por nome..."
          className="flex-1 px-6 py-3 rounded-lg border-2 border-indigo-300 focus:border-indigo-600 focus:outline-none transition-colors duration-300 shadow-md"
        />
        <button 
          type="submit"
          className="btn-primary px-8"
        >
          Buscar
        </button>
        {searchTerm && (
          <button 
            type="button"
            onClick={handleClear}
            className="btn-secondary px-6"
          >
            Limpar
          </button>
        )}
      </div>
    </form>
  )
}

export default SearchForm

