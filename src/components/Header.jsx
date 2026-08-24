import { useState } from "react"
import {
  FaFilm,
  FaHome,
  FaVideo,
  FaInfoCircle,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaHeart,
} from "react-icons/fa"

const navItems = [
  { id: "home", label: "Home", icon: FaHome },
  { id: "filmes", label: "Filmes", icon: FaVideo },
  { id: "favoritos", label: "Favoritos", icon: FaHeart },
  { id: "sobre", label: "Sobre", icon: FaInfoCircle },
  { id: "contato", label: "Contato", icon: FaEnvelope },
]

const Header = ({ currentPage, onNavigate, favoritesCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (id) => {
    onNavigate(id)
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-[#0a0f1a]/95 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => handleNav("home")}
            className="flex items-center gap-2 text-[#3b82f6] font-bold text-xl hover:opacity-90 transition"
          >
            <FaFilm className="text-2xl" />
            <span>
              Cine<span className="text-white">Flix</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === id
                    ? "bg-[#3b82f6] text-white"
                    : "text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon />
                {label}
                {id === "favoritos" && favoritesCount > 0 && (
                  <span className="ml-1 bg-[#38bdf8] text-black text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {favoritesCount}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-[#0a0f1a]">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium transition-colors ${
                  currentPage === id
                    ? "bg-[#3b82f6] text-white"
                    : "text-zinc-300 hover:bg-white/10"
                }`}
              >
                <Icon />
                {label}
                {id === "favoritos" && favoritesCount > 0 && (
                  <span className="ml-auto bg-[#38bdf8] text-black text-xs font-bold px-2 py-0.5 rounded-full">
                    {favoritesCount}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
