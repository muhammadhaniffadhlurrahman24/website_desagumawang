"use client"

import { Mail, Phone, Instagram } from "lucide-react"

const Footer = ({ setCurrentPage }) => {
  const PlaceholderLogo = () => (
    <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
      HK
    </div>
  )

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/images/logo/logobatang.png"
                alt="Logo Desa Gumawang"
                className="w-10 h-10 object-contain"
              />
              <div>
                <h3 className="text-xl font-bold">Desa Gumawang</h3>
                <p className="text-gray-300 text-sm">Kec. Pecalungan, Kab. Batangan</p>
              </div>
            </div>
            <p className="text-gray-300">
              Desa yang kaya akan hasil bumi dan budaya, dengan masyarakat yang ramah dan gotong royong.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Menu</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    setCurrentPage("beranda")
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="text-gray-300 cursor-pointer hover:text-white transition-colors"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage("profil")
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="text-gray-300 cursor-pointer hover:text-white transition-colors"
                >
                  Profil Desa
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage("produk")
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="text-gray-300 cursor-pointer hover:text-white transition-colors"
                >
                  Produk Unggulan
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage("kebudayaan")
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="text-gray-300 cursor-pointer hover:text-white transition-colors"
                >
                  Kebudayaan
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage("kontak")
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="text-gray-300 cursor-pointer hover:text-white transition-colors"
                >
                  Hubungi Kami
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300">desagumawang@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300">+62 812-3456-7890</span>
              </div>
              <div className="flex items-center space-x-3">
                <Instagram className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300">@desagumawang</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">© 2025 Desa Gumawang. Semua hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
