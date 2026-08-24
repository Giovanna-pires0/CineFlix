import { useState, useCallback } from "react"
import { FaTimes, FaStar, FaClock, FaHeart, FaRegHeart } from "react-icons/fa"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Button from "./components/Button"
import Home from "./pages/Home"
import Filmes from "./pages/Filmes"
import Sobre from "./pages/Sobre"
import Contato from "./pages/Contato"
import { movies } from "./data/movies"

function App() {
  const [page, setPage] = useState("home")
  const [favorites, setFavorites] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)

  const handleNavigate = useCallback((id) => {
    setPage(id)
    setSelectedMovie(null)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleToggleFavorite = useCallback((id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    )
  }, [])

  const handleSelectMovie = useCallback((movie) => {
    setSelectedMovie(movie)
  }, [])

  const closeModal = () => setSelectedMovie(null)

  const renderPage = () => {
    switch (page) {
      case "home":
        return (
          <Home
            movies={movies}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={handleNavigate}
            onSelectMovie={handleSelectMovie}
          />
        )
      case "filmes":
        return (
          <Filmes
            movies={movies}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectMovie={handleSelectMovie}
          />
        )
      case "favoritos":
        return (
          <Filmes
            movies={movies}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectMovie={handleSelectMovie}
            onlyFavorites
          />
        )
      case "sobre":
        return <Sobre />
      case "contato":
        return <Contato />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0f1a]">
      <Header
        currentPage={page}
        onNavigate={handleNavigate}
        favoritesCount={favorites.length}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer />

      {/* Modal de detalhes do filme */}
      {selectedMovie && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-[#111827] border border-zinc-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedMovie.poster}
                alt={selectedMovie.title}
                className="w-full h-56 sm:h-72 object-cover rounded-t-2xl"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/600x300/111827/3b82f6?text=CineFlix"
                }}
              />
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-[#3b82f6] transition"
                aria-label="Fechar"
              >
                <FaTimes size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold">{selectedMovie.title}</h2>
                  <p className="text-zinc-400 text-sm mt-1">
                    {selectedMovie.year} · {selectedMovie.genre} · Dir.{" "}
                    {selectedMovie.director}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-[#38bdf8] font-bold">
                    <FaStar /> {selectedMovie.rating}
                  </span>
                  <span className="flex items-center gap-1 text-zinc-400 text-sm">
                    <FaClock /> {selectedMovie.duration}
                  </span>
                </div>
              </div>

              <p className="text-zinc-300 leading-relaxed">
                {selectedMovie.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  variant={
                    favorites.includes(selectedMovie.id) ? "gold" : "secondary"
                  }
                  icon={
                    favorites.includes(selectedMovie.id) ? FaHeart : FaRegHeart
                  }
                  onClick={() => handleToggleFavorite(selectedMovie.id)}
                >
                  {favorites.includes(selectedMovie.id)
                    ? "Nos favoritos"
                    : "Adicionar aos favoritos"}
                </Button>
                <Button variant="ghost" onClick={closeModal}>
                  Fechar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
