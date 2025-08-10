"use client"

const Kebudayaan = ({ setCurrentPage }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-[#A12236]">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Kebudayaan & Acara Desa
            </h1>
            <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
              Melestarikan tradisi dan budaya lokal melalui berbagai acara yang meriah dan penuh makna
            </p>
          </div>
        </div>
      </section>

      {/* Cultural Events Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Karnaval Kemerdekaan */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-100">
              <div className="h-64 bg-gradient-to-br from-red-100 to-white flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">🎉</div>
                  <span className="text-gray-500">Foto Karnaval Kemerdekaan</span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-sm text-red-600 font-semibold mb-2">Menjelang 17 Agustus</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Karnaval Kemerdekaan</h3>
                <p className="text-gray-600 mb-4">
                  Perayaan hari kemerdekaan RI dengan pawai budaya yang meriah dan diikuti seluruh warga. 
                  Acara ini menampilkan kreativitas anak-anak dan warga dalam menghias diri dengan tema 
                  kemerdekaan dan budaya Indonesia.
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span className="mr-4">📍 Lapangan Desa Gumawang</span>
                  <span>⏰ 08:00 - 16:00 WIB</span>
                </div>
                <button 
                  onClick={() => setCurrentPage("detail-kebudayaan-karnaval")}
                  className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 cursor-pointer transition-colors"
                >
                  Baca Selengkapnya
                </button>
              </div>
            </div>

            {/* Festival Seni dan Budaya */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-100">
              <div className="h-64 bg-gradient-to-br from-purple-100 to-white flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">🎭</div>
                  <span className="text-gray-500">Foto Festival Seni dan Budaya</span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-sm text-purple-600 font-semibold mb-2">Menjelang 17 Agustus</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Festival Seni dan Budaya</h3>
                <p className="text-gray-600 mb-4">
                  Pentas seni yang menampilkan berbagai kesenian lokal, dari tari tradisional hingga musik modern. 
                  Festival ini menjadi ajang unjuk kebolehan para seniman lokal dan pelestarian budaya daerah.
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <span className="mr-4">📍 Balai Desa Gumawang</span>
                  <span>⏰ 19:00 - 23:00 WIB</span>
                </div>
                <button 
                  onClick={() => setCurrentPage("detail-kebudayaan-festival")}
                  className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 cursor-pointer transition-colors"
                >
                  Baca Selengkapnya
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Mengapa Penting Melestarikan Budaya?</h3>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="p-6 bg-white rounded-lg shadow-md">
                <div className="text-4xl mb-4">🏛️</div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Warisan Leluhur</h4>
                <p className="text-gray-600">Menjaga nilai-nilai dan tradisi yang telah diwariskan dari generasi ke generasi</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-md">
                <div className="text-4xl mb-4">🤝</div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Persatuan Warga</h4>
                <p className="text-gray-600">Mempererat tali silaturahmi dan kebersamaan antar warga desa</p>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-md">
                <div className="text-4xl mb-4">🌱</div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">Pendidikan Generasi</h4>
                <p className="text-gray-600">Mengajarkan nilai budaya kepada anak-anak dan generasi muda</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Kebudayaan 