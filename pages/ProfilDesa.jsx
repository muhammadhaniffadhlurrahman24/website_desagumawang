import { MapPin, Users } from "lucide-react"

const ProfilDesa = () => {
  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Profil Desa Gumawang</h1>
          <p className="text-xl text-green-100">Mengenal lebih dekat tentang desa kami</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Tentang Desa */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Tentang Desa</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Desa Gumawang adalah sebuah desa yang terletak di Kecamatan Pecalungan, Kabupaten Batangan. Desa ini
                dikenal dengan keramahan penduduknya dan potensi alam yang melimpah. Mayoritas penduduk bermata
                pencaharian sebagai petani dan peternak, dengan hasil pertanian yang berkualitas tinggi.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800">Luas Wilayah</h4>
                  <p className="text-green-600">±350 Hektar</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800">Jumlah Dusun</h4>
                  <p className="text-blue-600">5 Dusun</p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-800">Jumlah RT</h4>
                  <p className="text-yellow-600">12 RT</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-800">Jumlah RW</h4>
                  <p className="text-purple-600">4 RW</p>
                </div>
              </div>
            </div>

            {/* Lokasi Geografis */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Lokasi Geografis</h3>
              <div className="bg-gray-100 rounded-lg p-4 mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15840.123456789!2d109.7123456!3d-6.8987654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70c1234567890a%3A0x1234567890abcdef!2sGumawang%2C%20Pecalungan%2C%20Batang%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded"
                ></iframe>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Kecamatan Pecalungan, Kabupaten Batangan</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">±2.500 Jiwa (750 KK)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sejarah Desa */}
          <div className="bg-gray-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Sejarah Desa</h3>
            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">
                Desa Gumawang memiliki sejarah yang panjang dan kaya. Nama "Gumawang" berasal dari bahasa Jawa yang
                memiliki arti "tempat yang subur dan sejahtera". Desa ini didirikan pada awal abad ke-19 oleh para
                pendatang dari berbagai daerah yang mencari lahan pertanian yang subur.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Pada masa kolonial Belanda, desa ini menjadi salah satu penghasil beras terbesar di wilayah Pecalungan.
                Setelah kemerdekaan Indonesia, Desa Gumawang terus berkembang dengan mempertahankan tradisi pertanian
                sambil mengembangkan sektor-sektor lain seperti peternakan dan kerajinan tangan.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Hingga saat ini, Desa Gumawang tetap mempertahankan nilai-nilai gotong royong dan kearifan lokal dalam
                kehidupan bermasyarakat, sambil terus berinovasi untuk meningkatkan kesejahteraan warganya.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProfilDesa
