import { useState, useMemo } from "react"
import { FaFilter, FaSortAmountDown } from "react-icons/fa"
import MovieCard from "../components/MovieCard"
import SearchBar from "../components/SearchBar"
import { genres } from "../data/movies"

const Filmes = ({
  movies,
  favorites,
  onToggleFavorite,
  onSelectMovie,
  onlyFavorites = false,
}) => {
  const [search, setSearch] = useState("")
  const [genre, setGenre] = useState("Todos")
  const [sortBy, setSortBy] = useState("rating")

  const filtered = useMemo(() => {
    let list = onlyFavorites
      ? movies.filter((m) => favorites.includes(m.id))
      : [...movies]

    if (search.trim()) {
      const term = search.toLowerCase()
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(term) ||
          m.director.toLowerCase().includes(term) ||
          m.genre.toLowerCase().includes(term)
      )
    }

    if (genre !== "Todos") {
      list = list.filter((m) => m.genre === genre)
    }

    list = list.sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "year") return b.year - a.year
      if (sortBy === "title") return a.title.localeCompare(b.title)
      return 0
    })

    return list
  }, [movies, favorites, onlyFavorites, search, genre, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          {onlyFavorites ? "Meus Favoritos" : "Catálogo de Filmes"}
        </h1>
        <p className="text-zinc-400">
          {onlyFavorites
            ? "Filmes que você marcou como favoritos."
            : "Busque, filtre e explore nossa seleção."}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 mb-8 items-start lg:items-center">
        <SearchBar value={search} onChange={setSearch} />

        <div className="flex flex-wrap gap-3 w-full lg:w-auto">
          <div className="relative">
            <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm" />
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="bg-[#111827] border border-zinc-700 rounded-xl pl-9 pr-4 py-3 text-white focus:outline-none focus:border-[#3b82f6] appearance-none cursor-pointer"
            >
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <FaSortAmountDown className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#111827] border border-zinc-700 rounded-xl pl-9 pr-4 py-3 text-white focus:outline-none focus:border-[#3b82f6] appearance-none cursor-pointer"
            >
              <option value="rating">Nota</option>
              <option value="year">Ano</option>
              <option value="title">Título A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-zinc-400">
          <p className="text-xl mb-2">Nenhum filme encontrado</p>
          <p className="text-sm">
            {onlyFavorites
              ? "Adicione filmes aos favoritos clicando no coração."
              : "Tente alterar a busca ou o filtro de gênero."}
          </p>
        </div>
      ) : (
        <>
          <p className="text-zinc-500 text-sm mb-4">
            {filtered.length} filme{filtered.length !== 1 ? "s" : ""} encontrado
            {filtered.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavorite={favorites.includes(movie.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectMovie}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Filmes
