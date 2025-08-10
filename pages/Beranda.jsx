"use client"

const Beranda = ({ setCurrentPage }) => {
  const PlaceholderImage = ({ height, text, className, style }) => (
    <div
      className={`bg-gray-200 flex items-center justify-center text-gray-500 text-sm ${className}`}
      style={{ ...style, height: height || "200px" }}
    >
      {text || "Gambar akan ditambahkan"}
    </div>
  )

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
              Selamat Datang di
              <span className="block text-green-700">Desa Gumawang</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Desa yang terletak di Kecamatan Pecalungan, Kabupaten Batangan, dengan keindahan alam dan kekayaan budaya
              yang mempesona
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setCurrentPage("profil")
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="bg-green-700 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-800 transition-colors"
              >
                Jelajahi Profil Desa
              </button>
              <button
                onClick={() => {
                  setCurrentPage("produk")
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Lihat Produk Unggulan
              </button>
            </div>
          </div>
          <div className="mt-16">
            <img
              src="/images/hero/hero-desa-gumawang.jpg"
              alt="Pemandangan Desa Gumawang"
              className="w-full max-w-4xl mx-auto rounded-lg shadow-xl"
              onError={(e) => {
                e.target.style.display = "none"
                e.target.nextSibling.style.display = "block"
              }}
            />
            <PlaceholderImage
              height="400px"
              text="Foto Pemandangan Desa Gumawang"
              className="w-full max-w-4xl mx-auto rounded-lg shadow-xl"
              style={{ display: "none" }}
            />
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-green-50 rounded-lg">
              <h3 className="text-2xl font-bold text-green-800 mb-2">350+</h3>
              <p className="text-green-600">Hektar Luas Wilayah</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-lg">
              <h3 className="text-2xl font-bold text-blue-800 mb-2">2.500+</h3>
              <p className="text-blue-600">Jiwa Penduduk</p>
            </div>
            <div className="p-6 bg-yellow-50 rounded-lg">
              <h3 className="text-2xl font-bold text-yellow-800 mb-2">5</h3>
              <p className="text-yellow-600">Dusun</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Beranda
