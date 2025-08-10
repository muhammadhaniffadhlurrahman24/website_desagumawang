"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const Header = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigateTo = (page) => {
    setCurrentPage(page)
    setIsMenuOpen(false)
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const PlaceholderLogo = () => (
    <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
      DG
    </div>
  )

  return (
    <header className="bg-green-700 text-white shadow-lg fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <img
              src="/images/logo/logobatang.png"
              alt="Logo Desa Gumawang"
              className="w-10 h-10 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigateTo("beranda")}>
                Desa Gumawang
              </h1>
              <p className="text-sm text-green-100">Kec. Pecalungan, Kab. Batangan</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => navigateTo("beranda")}
              className={`cursor-pointer hover:text-green-500 transition-colors ${currentPage === "beranda" ? "text-white font-bold" : ""}`}
            >
              Beranda
            </button>
            <button
              onClick={() => navigateTo("profil")}
              className={`cursor-pointer hover:text-green-500 transition-colors ${currentPage === "profil" ? "text-white font-bold" : ""}`}
            >
              Profil Desa
            </button>
            <button
              onClick={() => navigateTo("produk")}
              className={`cursor-pointer hover:text-green-500 transition-colors ${currentPage === "produk" ? "text-white font-bold" : ""}`}
            >
              Produk Unggulan
            </button>
            <button
              onClick={() => navigateTo("kebudayaan")}
              className={`cursor-pointer hover:text-green-500 transition-colors ${currentPage === "kebudayaan" ? "text-white font-bold" : ""}`}
            >
              Kebudayaan
            </button>
            <button
              onClick={() => navigateTo("kontak")}
              className={`cursor-pointer hover:text-green-500 transition-colors ${currentPage === "kontak" ? "text-white font-bold" : ""}`}
            >
              Hubungi Kami
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => navigateTo("beranda")}
                className={`cursor-pointer text-left py-2 hover:text-green-200 transition-colors ${currentPage === "beranda" ? "text-green-200 font-semibold" : ""}`}
              >
                Beranda
              </button>
              <button
                onClick={() => navigateTo("profil")}
                className={`cursor-pointer text-left py-2 hover:text-green-200 transition-colors ${currentPage === "profil" ? "text-green-200 font-semibold" : ""}`}
              >
                Profil Desa
              </button>
              <button
                onClick={() => navigateTo("kebudayaan")}
                className={`cursor-pointer text-left py-2 hover:text-green-200 transition-colors ${currentPage === "kebudayaan" ? "text-green-200 font-semibold" : ""}`}
              >
                Kebudayaan
              </button>
              <button
                onClick={() => navigateTo("produk")}
                className={`cursor-pointer text-left py-2 hover:text-green-200 transition-colors ${currentPage === "produk" ? "text-green-200 font-semibold" : ""}`}
              >
                Produk Unggulan
              </button>
              <button
                onClick={() => navigateTo("kontak")}
                className={`cursor-pointer text-left py-2 hover:text-green-200 transition-colors ${currentPage === "kontak" ? "text-green-200 font-semibold" : ""}`}
              >
                Hubungi Kami
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
